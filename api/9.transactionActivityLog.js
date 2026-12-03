import http from 'k6/http';
import { domain, token } from './env.js';

export function transactionActivityLog() {
  const url = `${domain}/api/v1/log-activities/transaction/6b0cee97cf162805aba302e7`;
  const headers = {
    'Cookie': `access_token=${token}`,
  };
  const response = http.get(url, { headers });
  //console.log(response.body);
  return response;
}
