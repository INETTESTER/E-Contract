import { createSingleDocumentB2B } from '../api/11.createSingleDocumentB2B.js';
import { createEstampTransactionAfterB2B } from '../api/12.createEstampTransactionAfterB2B.js';
import { createSingleDocumentB2C } from '../api/15.createSingleDocumentB2C.js';
import { createEstampTransactionAfterB2C } from '../api/16.createEstampTransactionAfterB2C.js';
import { createGroupDocumentB2C } from '../api/21.createGroupDocumentB2C.js';
import { createEstampAfterGroupB2C } from '../api/22.createEstampAfterGroupB2C.js';
import { createGroupDocumentB2B } from '../api/27.createGroupDocumentB2B.js';
import { createEstampAfterGroupB2B } from '../api/28.createEstampAfterGroupB2B.js';

export const options = { vus: 1, iterations: 1, setupTimeout: '600s', insecureSkipTLSVerify: true }; // create + estamp ช้า เผื่อเวลา

// ขั้นเตรียมของแต่ละเส้น (สร้างเอกสารใหม่ทุกรอบ)
// 12 = 11            | 14 = 11 → 12
// 16 = 15            | 18 = 15 → 16
// 22 = 21            | 24 = 21        (group B2C: 22 ใช้ transaction_id / 24 ใช้ groupTransactionId)
// 28 = 27            | 30 = 27        (group B2B: 28 ใช้ transaction_id / 30 ใช้ groupTransactionId)
// 13, 17, 23, 29 ไม่ต้องเตรียม → ไฟล์ api หยิบจาก data*.json เอง
const apiNo = Number(__ENV.api_no);

const must = (res, label) => { // ไม่ได้ 200 = หยุดเลย ไม่เขียนไฟล์
  if (res.status !== 200) throw new Error(`${label} fail: ${res.status} ${res.body}`);
  return res;
};

// เอกสารเดี่ยว: create → (estamp) → คืน transactionId
function single(create, createLabel, estamp, estampLabel, needEstamp) {
  const res = must(create(), createLabel);
  const transactionId = res.json('data.transaction_id');
  if (!transactionId) throw new Error(`ไม่เจอ data.transaction_id: ${res.body}`);
  if (needEstamp) must(estamp(transactionId), estampLabel);
  return { transactionId };
}

// group: create group → (estamp ใบแรก) → คืน transactionId (ใบแรก) + groupTransactionId
function group(create, createLabel, estamp, estampLabel, needEstamp) {
  const res = must(create(), createLabel);
  const transactionId = res.json('data.transaction_id_list.0'); // เอกสารใบแรกใน group
  const groupTransactionId = res.json('data.template_group_transaction_id');
  if (!transactionId || !groupTransactionId) throw new Error(`ไม่เจอ transaction_id_list / template_group_transaction_id: ${res.body}`);
  if (needEstamp) must(estamp(transactionId), estampLabel);
  return { transactionId, groupTransactionId };
}

const steps = {
  12: () => single(createSingleDocumentB2B, 'create B2B (11)', createEstampTransactionAfterB2B, 'estamp (12)', false),
  14: () => single(createSingleDocumentB2B, 'create B2B (11)', createEstampTransactionAfterB2B, 'estamp (12)', true),
  16: () => single(createSingleDocumentB2C, 'create B2C (15)', createEstampTransactionAfterB2C, 'estamp (16)', false),
  18: () => single(createSingleDocumentB2C, 'create B2C (15)', createEstampTransactionAfterB2C, 'estamp (16)', true),
  22: () => group(createGroupDocumentB2C, 'create group B2C (21)', createEstampAfterGroupB2C, 'estamp group B2C (22)', false),
  24: () => group(createGroupDocumentB2C, 'create group B2C (21)', createEstampAfterGroupB2C, 'estamp group B2C (22)', false),
  28: () => group(createGroupDocumentB2B, 'create group B2B (27)', createEstampAfterGroupB2B, 'estamp group B2B (28)', false),
  30: () => group(createGroupDocumentB2B, 'create group B2B (27)', createEstampAfterGroupB2B, 'estamp group B2B (28)', false),
};

export function setup() {
  if (!steps[apiNo]) throw new Error(`api_no ไม่ต้องเตรียม transaction_id: ${__ENV.api_no}`);
  return { apiNo, ...steps[apiNo]() };
}

export default function () {} // งานทั้งหมดอยู่ใน setup()

export function handleSummary(data) {
  if (!data.setup_data) return { stdout: '❌ เตรียม transaction_id ไม่สำเร็จ\n' };
  const d = data.setup_data;
  return {
    'file/transaction_id.json': JSON.stringify(d), // path นับจากโฟลเดอร์ที่รัน ./open.sh
    stdout: `✅ transaction_id = ${d.transactionId}${d.groupTransactionId ? ` | groupTransactionId = ${d.groupTransactionId}` : ''} (สำหรับเส้น ${apiNo})\n`,
  };
}