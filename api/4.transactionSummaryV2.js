import http from 'k6/http';
import { domain, token } from './env.js';

export function transactionSummaryV2() {
  const url = `${domain}/api/v1/transaction/business/summary/v2?status=&search=&is_my_document=true&sub_status=`; // ค่าว่างส่งเป็น key= ตาม curl
  const headers = {
    'Cookie': `access_token=${token}`,
  };
  const response = http.get(url, { headers });
  //console.log(response.body);
  return response;
}
