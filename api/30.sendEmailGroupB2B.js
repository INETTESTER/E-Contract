import http from 'k6/http';
import { domain, token, authorization } from './env.js';

export function sendEmailGroupB2B(templateGroupTransactionId = '6b10ec397e3685310f14bc26') { // id ของ group (คนละตัวกับ transaction_id ของเส้น 27/28)
  const url = `${domain}/api/v1/transaction/group/b2b/send-email?business_id=175128061064325`;
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authorization}`, // Bearer token จาก env.js
    'Cookie': `access_token=${token}`, // access_token จาก env.js
  };
  const payload = JSON.stringify({
    template_group_transaction_id: templateGroupTransactionId,
  });
  const response = http.post(url, payload, { headers });
  //console.log(response.body);
  return response;
}
