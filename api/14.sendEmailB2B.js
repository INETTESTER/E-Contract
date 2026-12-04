import http from 'k6/http';
import { domain, token } from './env.js';

export function sendEmailB2B(transactionId) {
  const url = `${domain}/api/v1/transaction/b2b/send-email`;
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ',
    'Cookie': `access_token=${token}`,
  };
  const payload = JSON.stringify({
    transactionId: transactionId,
  });
  const response = http.post(url, payload, { headers });
  // console.log(response.body);
  return response;
}
