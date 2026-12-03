import { createSingleDocumentB2B } from '../api/11.createSingleDocumentB2B.js';
import { createEstampTransactionAfterB2B } from '../api/12.createEstampTransactionAfterB2B.js';
import { createSingleDocumentB2C } from '../api/15.createSingleDocumentB2C.js';
import { createEstampTransactionAfterB2C } from '../api/16.createEstampTransactionAfterB2C.js';

export const options = { vus: 1, iterations: 1, setupTimeout: '600s', insecureSkipTLSVerify: true }; // create + estamp ช้า เผื่อเวลา

// ขั้นเตรียมของแต่ละเส้น (สร้างเอกสารใหม่ทุกรอบ)
// 12 = 11            | 14 = 11 → 12
// 16 = 15            | 18 = 15 → 16
const apiNo = Number(__ENV.api_no);
const isB2C = apiNo >= 15;
const needEstamp = apiNo === 14 || apiNo === 18; // send email ต้องผ่าน e-stamp ก่อน

const must = (res, label) => { // ไม่ได้ 200 = หยุดเลย ไม่เขียนไฟล์
  if (res.status !== 200) throw new Error(`${label} fail: ${res.status} ${res.body}`);
  return res;
};

export function setup() {
  if (![12, 14, 16, 18].includes(apiNo)) throw new Error(`api_no ไม่ต้องเตรียม transaction_id: ${__ENV.api_no}`);
  const res = must(isB2C ? createSingleDocumentB2C() : createSingleDocumentB2B(), isB2C ? 'create B2C (15)' : 'create B2B (11)');
  const transactionId = res.json('data.transaction_id');
  if (!transactionId) throw new Error(`ไม่เจอ data.transaction_id: ${res.body}`);
  if (needEstamp) must(isB2C ? createEstampTransactionAfterB2C(transactionId) : createEstampTransactionAfterB2B(transactionId), isB2C ? 'estamp (16)' : 'estamp (12)');
  return { apiNo, transactionId };
}

export default function () {} // งานทั้งหมดอยู่ใน setup()

export function handleSummary(data) {
  if (!data.setup_data) return { stdout: '❌ เตรียม transaction_id ไม่สำเร็จ\n' };
  return {
    'file/transaction_id.json': JSON.stringify(data.setup_data), // path นับจากโฟลเดอร์ที่รัน ./open.sh
    stdout: `✅ transaction_id = ${data.setup_data.transactionId} (สำหรับเส้น ${apiNo})\n`,
  };
}
