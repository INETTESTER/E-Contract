#!/bin/bash
##########################################################################
##########################################################################
##########################################################################
##########################################################################
##########################################################################
                     api_no="21"             #เลขเส้นที่จะยิง 1-30 (ตามชื่อไฟล์ใน api/) → ชื่อ API/แท็บชีท ตั้งให้อัตโนมัติ
                                            #เส้น 12 14 16 18 22 24 28 30 จะเตรียม transaction_id ใหม่ให้อัตโนมัติ
                     google_sheet="https://docs.google.com/spreadsheets/d/1OZVgGMhFITG1grGjjXuo9csjmTryWdIAxqMzSOhAgXo/edit?usp=sharing"
                     id="999"                 #เปลี่ยน id ทุกครั้งที่ยิง
                     user="5";              #จำนวนผู้ใช้งาน
                     duration="1";          #วินาที
                     scenario="1"           #scenario="1" ยิงเเบบกำหนด request (duration ได้แค่ 1 วินาที)
                     cid="1"                #scenario="2" ยิงเเบบกำหนด VUs  (กำหนดว่า user x คน ใช้ระบบ x วินาที)
                                            #scenario="3" ยิงเเบบกำหนด request แต่ไม่แม่นยำ (duration กี่วินาทีก็ได้)
                     status="normal"        #พิมพ์คำว่า "normal" เพื่อยิงโหลดเเละ upload report ไปที่ sheet
                                            #พิมพ์คำว่า "report" upload report ล่าสุดไปที่ sheet
##########################################################################
##########################################################################
##########################################################################
##########################################################################
##########################################################################


# ชื่อ API = ชื่อแท็บใน Google Sheet (ต้องตรงทุกตัวอักษร)
case "$api_no" in
    1)  API="transactionStatusCount" ;;
    2)  API="businessTransactionList" ;;
    3)  API="businessTransactionGroupList" ;;
    4)  API="transactionSummaryV2" ;;
    5)  API="transactionList" ;;
    6)  API="transactionDetail" ;;
    7)  API="documentRefLookup" ;;
    8)  API="transactionRunningNumber" ;;
    9)  API="transactionActivityLog" ;;
    10) API="businessDocumentTypes" ;;
    11) API="createSingleDocumentB2B" ;;
    12) API="createEstampTransactionAfterB2B" ;;
    13) API="validateB2B" ;;
    14) API="sendEmailB2B" ;;
    15) API="createSingleDocumentB2C" ;;
    16) API="createEstampTransactionAfterB2C" ;;
    17) API="validateB2C" ;;
    18) API="sendEmailB2C" ;;
    19) API="templateGroupDetailB2C" ;;
    20) API="validateGroupFormB2C" ;;
    21) API="createGroupDocumentB2C" ;;
    22) API="createEstampAfterGroupB2C" ;;
    23) API="validateB2CAfterGroup" ;;
    24) API="sendEmailGroupB2C" ;;
    25) API="templateGroupDetailB2B" ;;
    26) API="validateGroupFormB2B" ;;
    27) API="createGroupDocumentB2B" ;;
    28) API="createEstampAfterGroupB2B" ;;
    29) API="validateB2BAfterGroup" ;;
    30) API="sendEmailGroupB2B" ;;
    *)  echo "❌ Invalid api_no: $api_no (ต้องเป็น 1-30)"; exit 1 ;;
esac
echo "🎯 API $api_no: $API"

folder_report=$(date +"%d-%m-%y") #ห้ามเปลี่ยน
if [ ! -d "report/$folder_report" ]; then
  # ถ้าไม่มีให้สร้างโฟลเดอร์ folder
  mkdir "report/$folder_report"
fi

filenamex="$API-$user-$id"
if [ "$status" = "normal" ]; then
    # เตรียม transaction_id ใหม่ (เฉพาะเส้นที่ต้องใช้) ไม่นับรวมใน report
    rm -f file/transaction_id.json   # ลบของเก่าทุกครั้ง กันใช้ id ที่หมดอายุ
    case "$api_no" in
        12|14|16|18|22|24|28|30)
            echo "🔑 Preparing transaction_id for API $api_no...."
            k6 run --quiet --env api_no="$api_no" config/getTransactionId.js
            if [ ! -f "file/transaction_id.json" ]; then
                echo "❌ Prepare transaction_id failed"
                exit 1
            fi
            ;;
    esac

    # รัน main/main.js และรอจนกว่าจะเสร็จ
    k6 run --env api_no="$api_no" --env id="$id" --env cid="$cid" --env projectname="$API" --env scenariox="$scenario" --env user="$user" --env durationx="$duration" --summary-export=report/"$folder_report"/"$filenamex".json main/main.js

    # รอจนกว่าการรันเสร็จสิ้น
    wait

    # รัน main/insertdata.js
    if [ -f "report/$folder_report/$filenamex.json" ]; then
        echo "✨ Uploading report...."
        k6 run --env filename="$filenamex" --env projectname="$API" --env date="$folder_report" --env id="$id" --env user="$user" --env durationx="$duration" --env google_link="$google_sheet" config/insertdata.js --no-summary
    fi
elif [ "$status" = "report" ]; then
    # รันแค่ main/insertdata.js
    if [ -f "report/$folder_report/$filenamex.json" ]; then
        echo "✨ Uploading report...."
        k6 run --env filename="$filenamex" --env projectname="$API" --env date="$folder_report" --env id="$id" --env user="$user" --env durationx="$duration" --env google_link="$google_sheet" config/insertdata.js --no-summary
    else
        echo "❌ Report not found"
    fi
else
    echo "❌ Invalid report value: $status"
fi