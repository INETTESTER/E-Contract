import http from 'k6/http';
import exec from 'k6/execution';
import { SharedArray } from 'k6/data';
import { domain, token, authorization } from './env.js';

const ids = new SharedArray('transaction_ids', () => JSON.parse(open('../file/dataB2B.json')).id); // อ่าน data.json ครั้งเดียว ทุก VU ใช้ร่วมกัน

export function validateB2B(transactionId) {
  const i = exec.scenario.iterationInTest; // ลำดับ request ไม่ซ้ำกันทุก VU (0,1,2,...)
  if (!transactionId && i >= ids.length) console.warn(`data.json มี id ${ids.length} ตัว → request ที่ ${i + 1} วนกลับมาใช้ id ซ้ำ`);
  const txid = transactionId || ids[i % ids.length]; // ส่ง id มา (จาก getTransactionId) ใช้ตัวนั้น / ไม่ส่ง → หยิบจาก data.json คนละตัวต่อ request
  const url = `${domain}/api/v1/transaction/b2b/validation`;
  const headers = {
    'Content-Type': 'application/json',
    'Cookie': `access_token=${token}`,
    'Authorization': `Bearer ${authorization}`,
  };
  const payload = JSON.stringify({
    transaction_id: txid,
  });
  const response = http.post(url, payload, { headers });
  if (response.status === 400) {console.log(txid)};
  // console.log(response.body);
  return response;
}
