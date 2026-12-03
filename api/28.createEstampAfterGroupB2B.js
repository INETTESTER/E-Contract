import http from 'k6/http';
import { domain, token, authorization } from './env.js';

export function createEstampAfterGroupB2B(transactionId = '6b10ec397e3685310f14bc2b') { // ไม่ส่ง id มา → ใช้ค่าตาม curl
  const url = `${domain}/api/v1/e-stamp/transaction`;
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authorization}`, // Bearer token จาก env.js
    'Cookie': `access_token=${token}`, // access_token จาก env.js
  };
  const payload = JSON.stringify({
    eform_id: '',
    name: 'ลักษณะตราสาร 1. Loadtest Group B2B E-Stamp',
    eform_data: {
      documentDetail: {
        typeCode: '1',
      },
      instInfo: [
        {
          effectiveDate: '2026-12-02',
          expireDate: '2026-12-02',
          instAmount: 855554,
          taxPayer: {
            branchNo: '00000',
            branchType: 'O',
            relationship: '1',
          },
          party: {
            branchNo: '00000',
            branchType: 'O',
            name: 'บริษัท โพรเทคดาต้า จำกัด',
            surname: '',
            postalTradeAddress: {
              buildingName: 'ที่อยู่สำหรับองค์กรแบบย่อ',
              buildingNumber: '1768',
              cityName: 'ห้วยขวาง',
              citySubDivisionName: 'บางกะปิ',
              countryId: 'TH',
              countrySubDivisionName: 'กรุงเทพมหานคร',
              floorNo: '',
              junctionName: '',
              moo: '',
              postCode: '10310',
              roomNo: '',
              soiName: '',
              streetName: 'เพชรบุรีตัดใหม่',
              villageName: '',
            },
            specifiedTaxRegistration: {
              id: '0202233445566',
            },
            titleName: 'บริษัทจำกัด',
            totalParty: '1',
          },
          attachDetail: {
            actionType: '0',
            arrayDetail: [
              {
                attType: '1',
                attActionType1: '3',
                attDetail1: '5/6',
                attDetail2: 'อนุสาวรีย์',
                attDetail3: 'บางเขน',
                attDetail4: 'กรุงเทพมหานคร',
                attDetail5: 'อาคาร ซีเคียวโค้ด',
              },
              {
                attType: '2',
                attActionType1: '4',
                attAmount1: 777777,
                attAmount2: 77777,
                attAmount3: 855554,
              },
            ],
          },
          relateContract: [],
        },
      ],
    },
    transaction_id: transactionId,
    type_code: '1',
    payer_name: 'อานนท์ แสงเพชร',
    email: 'worawut.bunr@thai.com',
    payer: 'internal',
    is_draft: false,
    fee: 856,
  });
  const response = http.post(url, payload, { headers });
  //console.log(response.body);
  return response;
}
