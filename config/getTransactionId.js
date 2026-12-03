import { createSingleDocumentB2B } from '../api/11.createSingleDocumentB2B.js';
import { createEstampTransactionAfterB2B } from '../api/12.createEstampTransactionAfterB2B.js';
import { validateB2B } from '../api/13.validateB2B.js';
import { createSingleDocumentB2C } from '../api/15.createSingleDocumentB2C.js';
import { createEstampTransactionAfterB2C } from '../api/16.createEstampTransactionAfterB2C.js';
import { validateB2C } from '../api/17.validateB2C.js';

export const options = { vus: 1, iterations: 1, setupTimeout: '600s', insecureSkipTLSVerify: true }; // create + estamp + validate ช้า เผื่อเวลา

const apiNo = Number(__ENV.api_no); // เส้นที่จะเทส: 12-14 = B2B, 16-18 = B2C
const isB2C = apiNo >= 16;
const stepsBefore = apiNo - (isB2C ? 16 : 12); // 0 = แค่ create, 1 = +estamp, 2 = +estamp+validate

const must = (res, label) => { // ไม่ได้ 200 = หยุดเลย ไม่เขียนไฟล์
    if (res.status !== 200) throw new Error(`${label} fail: ${res.status} ${res.body}`);
    return res;
};

export function setup() {
    if (![12, 13, 14, 16, 17, 18].includes(apiNo)) throw new Error(`api_no ไม่ต้องใช้ transaction_id: ${__ENV.api_no}`);
    const res = must(isB2C ? createSingleDocumentB2C() : createSingleDocumentB2B(), isB2C ? 'create B2C (15)' : 'create B2B (11)');
    const transactionId = res.json('data.transaction_id');
    if (!transactionId) throw new Error(`ไม่เจอ data.transaction_id: ${res.body}`);
    if (stepsBefore >= 1) must(isB2C ? createEstampTransactionAfterB2C(transactionId) : createEstampTransactionAfterB2B(transactionId), isB2C ? 'estamp (16)' : 'estamp (12)');
    if (stepsBefore >= 2) must(isB2C ? validateB2C(transactionId) : validateB2B(transactionId), isB2C ? 'validate (17)' : 'validate (13)');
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