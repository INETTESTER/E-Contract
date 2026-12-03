import http from 'k6/http';
import { domain, token } from './env.js';

export function transactionRunningNumber() {
  const url = `${domain}/api/v1/transaction/running-number?document_ref_id=LT-MX2PR7G9-6823`;
  const headers = {
    'Cookie': `access_token=${token}`,
  };
  const response = http.get(url, { headers });
  //console.log(response.body);
  return response;
}
