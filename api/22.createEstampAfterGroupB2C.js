import http from 'k6/http';
import { domain, token, authorization } from './env.js';

export function createEstampAfterGroupB2C(transactionId = '6b10e42e7e3685310f14628e') { // ไม่ส่ง id มา → ใช้ค่าตาม curl
  const url = `${domain}/api/v1/e-stamp/transaction`;
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authorization}`, // Bearer token จาก env.js
    'Cookie': `access_token=${token}`, // access_token จาก env.js
  };
  const payload = JSON.stringify({
    eform_id: '',
    name: 'ลักษณะตราสาร 1. Loadtest Group E-Stamp',
    eform_data: {
      documentDetail: {
        typeCode: '1',
      },
      instInfo: [
        {
          effectiveDate: '2026-12-02',
          expireDate: '2026-12-02',
          instAmount: 1358023,
          taxPayer: {
            branchNo: '00000',
            branchType: 'O',
            relationship: '1',
          },
          party: {
            branchNo: null, // บุคคลธรรมดา → null ตาม curl
            branchType: null,
            name: 'สุสพัส',
            surname: 'แสงเพชร',
            postalTradeAddress: {
              buildingName: '',
              buildingNumber: '3214',
              cityName: 'กรงปินัง',
              citySubDivisionName: 'กรงปินัง',
              countryId: 'TH',
              countrySubDivisionName: 'ยะลา',
              floorNo: '',
              junctionName: '',
              moo: '',
              postCode: 95000, // curl ส่งเป็นตัวเลข (เส้น B2B ส่งเป็น string)
              roomNo: '',
              soiName: '',
              streetName: '',
              villageName: '',
            },
            specifiedTaxRegistration: {
              id: '1319800364213',
            },
            titleName: 'นาย',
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
                attAmount1: 1234567,
                attAmount2: 123456,
                attAmount3: 1358023,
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
    fee: 1359,
  });
  const response = http.post(url, payload, { headers });
  //console.log(response.body);
  return response;
}
