import http from 'k6/http';
import { domain, token } from './env.js';

export function transactionDetail() {
  const url = `${domain}/api/v1/transaction/?type=`;
  const headers = {
    'Cookie': `access_token=${token}`,
  };
  const response = http.get(url, { headers });
  //console.log(response.body);
  return response;
}