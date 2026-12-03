//=============================== import API =================================
import { sleep, scenario, error_check, options } from '../config/common.js';
import { response_check } from '../check/logresponse.js';
import {transactionStatusCount} from "../api/1.transactionStatusCount.js";
import {businessTransactionList} from "../api/2.businessTransactionList.js";
import {businessTransactionGroupList} from "../api/3.businessTransactionGroupList.js";
import {transactionSummaryV2} from "../api/4.transactionSummaryV2.js";
import {transactionList} from "../api/5.transactionList.js";
import {transactionDetail} from "../api/6.transactionDetail.js";
import {documentRefLookup} from "../api/7.documentRefLookup.js";
import {transactionRunningNumber} from "../api/8.transactionRunningNumber.js";
import {transactionActivityLog} from "../api/9.transactionActivityLog.js";
import {businessDocumentTypes} from "../api/10.businessDocumentTypes.js";
import {createSingleDocumentB2B} from "../api/11.createSingleDocumentB2B.js";
import {createEstampTransactionAfterB2B} from "../api/12.createEstampTransactionAfterB2B.js";
import {validateB2B} from "../api/13.validateB2B.js";
import {sendEmailB2B} from "../api/14.sendEmailB2B.js";
import {createSingleDocumentB2C} from "../api/15.createSingleDocumentB2C.js";
import {createEstampTransactionAfterB2C} from "../api/16.createEstampTransactionAfterB2C.js";
import {validateB2C} from "../api/17.validateB2C.js";
import {sendEmailB2C} from "../api/18.sendEmailB2C.js";
export { options }; const cid = __ENV.cid || '1'; let response;

//=============================== เลือก API ==================================
const apiNo = __ENV.api_no; // ตั้งค่าที่ open.sh (api_no)

let txid; // transaction_id จากขั้นเตรียมใน open.sh (13, 17 ไม่ได้ส่งมา → ไฟล์ api หยิบจาก dataB2B/dataB2C.json เอง)
try { txid = JSON.parse(open('../file/transaction_id.json')).transactionId; } catch (e) {}

const apis = {
  //============ สถานะสัญญา ============
  1: () => transactionStatusCount(),
  2: () => businessTransactionList(),
  3: () => businessTransactionGroupList(),
  4: () => transactionSummaryV2(),
  5: () => transactionList(),
  6: () => transactionDetail(),
  7: () => documentRefLookup(),
  8: () => transactionRunningNumber(),
  9: () => transactionActivityLog(),
  //============ Create Single Document ============
  10: () => businessDocumentTypes(),
  11: () => createSingleDocumentB2B(),
  12: () => createEstampTransactionAfterB2B(txid),
  13: () => validateB2B(txid),
  14: () => sendEmailB2B(txid),
  15: () => createSingleDocumentB2C(),
  16: () => createEstampTransactionAfterB2C(txid),
  17: () => validateB2C(txid),
  18: () => sendEmailB2C(txid),
};

if (!apis[apiNo]) throw new Error(`api_no ไม่ถูกต้อง: "${apiNo}" (ต้องเป็น 1-18)`); // หยุดก่อนยิง
if (['12', '14', '16', '18'].includes(apiNo) && !txid) throw new Error(`เส้น ${apiNo} ต้องใช้ transaction_id แต่ไม่พบ file/transaction_id.json`);

//============================================================================

export default function () {
  response = apis[apiNo]();
  response_check(response);
  error_check(response);
  sleep(1)
}