import http from 'k6/http';
import { domain, token, authorization } from './env.js';

export function createEstampTransactionAfterB2C(transactionId = '6b0e994f4b2024826527f0b3') {
  const url = `${domain}/api/v1/e-stamp/transaction`;
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Cookie': `access_token=${token}`,
    'Authorization': `Bearer ${authorization}`,
  };
  const payload = JSON.stringify({
    eform_id: '',
    name: 'ลักษณะตราสาร 1. Loadtest E-Stamp',
    eform_data: {
      documentDetail: {
        typeCode: '1',
      },
      instInfo: [
        {
          effectiveDate: '2026-11-26',
          expireDate: '2026-11-26',
          instAmount: 126670,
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
                attAmount1: 123456,
                attAmount2: 3214,
                attAmount3: 126670,
              },
            ],
          },
          relateContract: [],
        },
      ],
    },
    transaction_id: transactionId,
    type_code: '1',
    payer_name: 'testbiz005',
    email: 'worawut.bunr@thai.com',
    payer: 'internal',
    is_draft: false,
    fee: 127,
  });
  const response = http.post(url, payload, { headers });
  // console.log(response.body);
  return response;
}
