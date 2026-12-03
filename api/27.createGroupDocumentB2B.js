import http from 'k6/http';
import { domain, token, authorization } from './env.js';

const BIZ = '175128061064325';

// ===== flow_data (8 step) ของ main_contract =====
const step = (index, action, type_entity, co_contract, name, email, id_card = '', business_id = BIZ) => ({
    index,
    section: '26,28',
    action,
    validate_type: '',
    validate_data: '',
    selfie_video: false,
    script_video: '',
    type_entity,
    co_contract,
    entity: [{ name, id_card, email, has_ca: false, is_in_business: false, no_edit_mail: false, nationality: 'thailand', business_id }],
    no_edit_mail: false,
});
const flowData = [
    step(0, 'approver', 'sender', 'internal', 'อานนท์ แสงเพชร', 'worawut.bunr@thai.com'),
    step(1, 'approver', 'personal', 'internal', 'เจ้าหน้าที่ เพนเทส', 'test.pent4@thai.com', '', '2825019174426763'),
    step(2, 'approver', 'personal', 'internal', 'เจ้าหน้าที่ เพนเทสสอง', 'test.pent_5450@thai.com', '', '2825019174426763'),
    step(3, 'approver', 'personal', 'internal', 'เจ้าหน้าที่ ทดสอบ', 'worawut.bun@thai.com'),
    step(4, 'signer', 'personal', 'external', 'พงศกร มั่นจิต', 'pongsakorn.mu@thai.com', '', ''),
    step(5, 'approver', 'personal', 'internal', 'สุสพัส แสงเพชร', 'susaphat.sa@thai.com'),
    step(6, 'signer', 'personal', 'internal', 'พีรวัส ใจเที่ยง', 'peerawat.ja@thai.com'),
    step(7, 'signer', 'personal', 'internal', 'รัชนี พระบรรเทา', 'ratchanee.pra@thai.com'),
];

// ===== ตำแหน่งลายเซ็น / e-seal (ค่าเหมือนกันหมด ต่างแค่ตำแหน่ง) =====
const sig = (index, left, llx, lly, top, step_index, text, actorId, pageNumber, font_weight) => ({
    type: 'signature', background_color: 'rgba(239, 68, 68, 0.3)', border_color: 'none', border_radius: '0', border_style: 'none', border_width: '0',
    fill: '#000000', font_family: 'Arial', font_style: 'normal', font_weight, height: '78', index, justify_content: 'flex-start',
    left, llx, lly, urx: '0.23856', ury: '0.09848', margin: '0', padding: '4', pageNumber, required: 'false',
    scale_X: left, scale_Y: top, step_index, text_align: 'left', text_decoration: 'none', top, width: '146', font_size: 14, underline: false,
    text, signatureType: 'signature', actorId, image_base64: '',
});
const eseal = (left, llx, lly, top, pageNumber) => ({
    type: 'eseal', background_color: 'rgba(239, 68, 68, 0.3)', border_color: 'none', border_radius: '0', border_style: 'none', border_width: '0',
    fill: '#000000', font_family: 'Arial', font_size: 14, font_style: 'normal', font_weight: 'normal', height: '78', index: 0, justify_content: 'flex-start',
    left, llx, lly, margin: '0', padding: '4', pageNumber, required: 'false', scale_X: left, scale_Y: top, step_index: 6,
    text_align: 'left', text_decoration: 'none', top, underline: false, urx: '0.23856', ury: '0.09848', width: '146',
    text: 'ต้นสัญญา', stampType: 'ต้นสัญญา', value: '', section: 'มาตรา 26 และมาตรา 28',
});
const form = (template_form_id, signatures, esealItem) => ({
    template_form_id, mapping_text: [], mapping_checkbox: [], mapping_date_time: [], mapping_signature: signatures,
    mapping_radiobox: [], mapping_doc_no: [], mapping_more_file: [], mapping_eseal: [esealItem],
});
// เอกสาร 3 ใบที่ลายเซ็นอยู่ step 4 / 6 / 7 (คนที่ 5 / 7 / 8)
const sigs = (page, fw, p) => [
    sig(0, p[0][0], p[0][1], p[0][2], p[0][3], 4, 'ลายเซ็น คนที่ 5', '4', page, fw),
    sig(1, p[1][0], p[1][1], p[1][2], p[1][3], 6, 'ลายเซ็น คนที่ 7', '6', page, fw),
    sig(2, p[2][0], p[2][1], p[2][2], p[2][3], 7, 'ลายเซ็น คนที่ 8', '7', page, fw),
];

const body = {
    is_renew: false,
    template_group_id: '6b0fd7c36d567068651eb01d',
    redis_key: [ // key ไฟล์ที่ upload ไว้ใน redis (น่าจะมีวันหมดอายุ / ใช้ได้ครั้งเดียว)
        'template_form_upload:f4e7d8a5-47d2-4d62-9339-a788f3685d0a',
        'template_form_upload:6e10c819-dee6-4b52-b52f-c9348502aaff',
        'template_form_upload:dd2c4ef0-22fd-45f0-8624-5fe5328f7d45',
        'template_form_upload:55403d08-07b9-47fc-bab8-01b0ab24be9d',
    ],
    main_contract: {
        document_ref_id: '', // สร้างใหม่ทุก request ใน function (server ไม่รับค่าว่าง)
        is_draft: false,
        is_enabled: false,
        start_enabled: '2026-12-02',
        end_enabled: '2026-12-02',
        location_code: '',
        shop_name: '',
        estamp_payment: 'internal',
        estamp_payer: {
            name: 'อานนท์ แสงเพชร',
            email: 'worawut.bunr@thai.com',
            tax_payer_party: 'internal',
        },
        form_estamp_id: '',
        contract_type: 'b2b',
        flow_data: flowData,
        mapping_more_file: [],
        legal_recheck: true,
        legal_review: 5,
        internal_seal: true,
        external_seal: false,
        co_tax_id: '0202233445566',
        is_extendable: false,
        notify_before_expired: '',
        ref_num: '',
        operator: {
            name: '',
            email: '',
        },
    },
    form_data_list: [
        form('6b0fd0bb6d567068651e32cf', sigs(9, 'normal', [
            ['228.95971431100298', '0.37412', '0.53583', '289.62522154482247'],
            ['159.27126468077392', '0.26025', '0.66392', '188.17562043667874'],
            ['315.73744247007255', '0.51591', '0.66509', '187.24488989069906'],
        ]), eseal('27.921916379390606', '0.04562', '0.02228', '696.3544843397667', 9)),
        form('6b0fd1676d567068651e389f', sigs(3, 'signature', [
            ['241.08973106971155', '0.39394', '0.66131', '190.24358191856973'],
            ['171.85896183894232', '0.28082', '0.78252', '94.24358191856972'],
            ['320.47434645432696', '0.52365', '0.78485', '92.39742807241588'],
        ]), eseal('215.2435772235577', '0.35171', '0.36177', '427.47436523437506', 3)),
        form('6b0fd70f6d567068651e993c', sigs(2, 'signature', [
            ['233.6133670409014', '0.38172', '0.51585', '305.44764082647714'],
            ['153.67398615135957', '0.2511', '0.65569', '194.69073425853657'],
            ['318.52963410801163', '0.52047', '0.65334', '196.55219535049594'],
        ]), eseal('452.3350453461278', '0.73911', '0.87427', '21.574824302672656', 2)),
        form('6b0fd7ab6d567068651eabbc', sigs(3, 'signature', [
            ['239.19775031677952', '0.39085', '0.49587', '321.2700601081318'],
            ['161.94711500046552', '0.26462', '0.62279', '220.75116114232566'],
            ['313.65619399515447', '0.51251', '0.62866', '216.0975084124272'],
        ]), eseal('28.852646925370294', '0.04714', '0.08809', '644.2335737649042', 3)),
    ],
}; // โครง body สร้างครั้งเดียวตอนโหลดไฟล์

// เลขอ้างอิงแบบเดียวกับหน้าเว็บ: GRP-<เวลา base36>-<เลขสุ่ม 4 หลัก> เช่น GRP-MX708R4G-1181
const newRefId = () => `GRP-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

export function createGroupDocumentB2B() {
    const url = `${domain}/api/v1/transaction/group/b2b/v2`;
    const headers = {
        'Accept': 'application/json, text/plain, */*',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authorization}`, // Bearer token จาก env.js
        'Cookie': `access_token=${token}`, // access_token จาก env.js
    };
    const payload = JSON.stringify({ ...body, main_contract: { ...body.main_contract, document_ref_id: newRefId() } }); // ref id ไม่ซ้ำทุก request
    const response = http.post(url, payload, { headers });
    //console.log(response.body);
    return response;
}