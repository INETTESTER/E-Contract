import http from 'k6/http';
import { domain, token, authorization } from './env.js';

export function sendEmailGroupB2C(templateGroupTransactionId = '6b10e42e7e3685310f14628b') { // id ของ group (คนละตัวกับ transaction_id ของเส้น 21/22)
  const url = `${domain}/api/v1/transaction/group/b2c/send-email?business_id=175128061064325`;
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
