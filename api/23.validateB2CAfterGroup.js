import http from 'k6/http';
import exec from 'k6/execution';
import { SharedArray } from 'k6/data';
import { domain, token, authorization } from './env.js';

const ids = new SharedArray('transaction_ids_b2c_23', () => {
  try { return JSON.parse(open('../file/dataB2C.json')).id || []; } catch (e) { return []; } // ไฟล์ว่าง/พัง → [] (ไม่ทำให้เส้นอื่นรันไม่ได้)
});

export function validateB2CAfterGroup(transactionId) {
  let txid = transactionId; // ส่ง id มา → ใช้ตัวนั้นเลย
  if (!txid) { // ไม่ส่งมา → หยิบจาก dataB2C.json คนละตัวต่อ request (exec.scenario ใช้ได้เฉพาะตอน VU ยิง ห้ามเรียกใน setup)
    if (ids.length === 0) exec.test.abort('file/dataB2C.json ว่างหรือ JSON ไม่ถูกต้อง (ต้องเป็น { "id": [...] })'); // หยุดทั้งเทส ไม่ยิงเปล่า
    const i = exec.scenario.iterationInTest; // ลำดับ request ไม่ซ้ำกันทุก VU (0,1,2,...)
    if (i >= ids.length) console.warn(`dataB2C.json มี id ${ids.length} ตัว → request ที่ ${i + 1} วนกลับมาใช้ id ซ้ำ`);
    txid = ids[i % ids.length];
  }
  const url = `${domain}/api/v1/transaction/b2c/validation`;
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authorization}`, // Bearer token จาก env.js
    'Cookie': `access_token=${token}`, // access_token จาก env.js
  };
  const payload = JSON.stringify({
    transaction_id: txid,
  });
  const response = http.post(url, payload, { headers, timeout: '300s' }); // timeout 300s เฉพาะเส้นนี้ (default k6 = 60s)
  //console.log(response.body);
  return response;
}
