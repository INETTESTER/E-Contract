import http from 'k6/http';
import { domain, token } from './env.js';

export function businessTransactionGroupList() {
  const dept = '%E0%B9%81%E0%B8%9C%E0%B8%99%E0%B8%81%E0%B8%84%E0%B9%89%E0%B8%AD%E0%B8%99%E0%B9%80%E0%B8%AE%E0%B9%88%E0%B8%B2%E0%B9%80%E0%B8%97%E0%B8%B5%E0%B8%A2%E0%B8%99'; // "แผนกค้อนเฮ่าเทียน" (encode แล้ว)
  const url = `${domain}/api/v1/transaction/business/group`
    + '?page=1&limit=10&status=&search=&sub_status='
    + '&business_document_type_id=6aed3ca485cbe6bddea0fe91'
    + '&action=&contract_type=b2b&section=&date_type=month&start_date=&end_date=&sort_recent='
    + `&is_my_document=true&part_description_dept=${dept}&department=${dept}`;
  const headers = {
    'Cookie': `access_token=${token}`,
  };
  const response = http.get(url, { headers });
  //console.log(response.body);
  return response;
}
