import http from 'k6/http';
import { domain, token, authorization } from './env.js';

export function templateGroupDetailB2B() {
  const url = `${domain}/api/v1/templates/group/6b0fd7c36d567068651eb01d/detail?business_id=175128061064325&page=1&limit=4`; // template group id (B2B) + query ค่าตายตัวตาม curl
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authorization}`, // Bearer token จาก env.js
    'Cookie': `access_token=${token}`, // access_token จาก env.js
  };
  const response = http.get(url, { headers });
  //console.log(response.body);
  return response;
}
