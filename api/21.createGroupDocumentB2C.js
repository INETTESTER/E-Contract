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
    step(1, 'approver', 'personal', 'internal', 'เจ้าหน้าที่ ทดสอบสอง', 'test.two_2302@thai.com'),
    step(2, 'approver', 'personal', 'internal', 'ภูมินทร์ ดีใหญ่', 'phumin.de@thai.com'),
    step(3, 'approver', 'personal', 'internal', 'ปรัชญา ปู่หลุ่น', 'patchaya.pu@thai.com'),
    step(4, 'signer', 'personal', 'external', 'สุสพัส แสงเพชร', 'helozchtemplate@gmail.com', '1319800364213', ''),
    step(5, 'approver', 'personal', 'internal', 'รัชนี พระบรรเทา', 'ratchanee.pra@thai.com'),
    step(6, 'signer', 'personal', 'internal', 'เจ้าหน้าที่ ทดสอบหนึ่ง', 'testbiz001@thai.com'),
    step(7, 'signer', 'personal', 'internal', 'พีรวัส ใจเที่ยง', 'peerawat.ja@thai.com'),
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
    template_group_id: '6b0fc1b64b202482652964ac',
    redis_key: [ // key ไฟล์ที่ upload ไว้ใน redis (น่าจะมีวันหมดอายุ / ใช้ได้ครั้งเดียว)
        'template_form_upload:779c9499-199b-4f58-ba4b-c646796f5e4f',
        'template_form_upload:f1a04758-a7f3-4a7d-a6b3-6ebfc9ffb260',
        'template_form_upload:6aa0355c-2415-4a08-82a3-6980d43b7b7b',
        'template_form_upload:343177e0-58a0-4cfa-9a78-ef80f4f4871a',
    ],
    main_contract: {
        document_ref_id: '', // สร้างใหม่ทุก request ใน function (server ไม่รับค่าว่าง)
        is_draft: false,
        is_enabled: false,
        start_enabled: '2026-11-26',
        end_enabled: '2026-11-26',
        location_code: '',
        shop_name: '',
        estamp_payment: 'internal',
        estamp_payer: {
            name: 'อานนท์ แสงเพชร',
            email: 'worawut.bunr@thai.com',
            tax_payer_party: 'internal',
        },
        form_estamp_id: '',
        contract_type: 'b2c',
        flow_data: flowData,
        mapping_more_file: [],
        legal_recheck: true,
        legal_review: 5,
        internal_seal: true,
        external_seal: false,
        co_tax_id: '',
        is_extendable: false,
        notify_before_expired: '',
        ref_num: '',
        operator: {
            name: '',
            email: '',
        },
    },
    form_data_list: [
        form('6b08082607d94c67134817fc', sigs(9, 'normal', [
            ['231.85896183894232', '0.37885', '0.54243', '284.3974280724159'],
            ['150.6281926081731', '0.24612', '0.66932', '183.8974280724159'],
            ['320.46155724158655', '0.52363', '0.66721', '185.74358191856973'],
        ]), eseal('450.6281926081731', '0.73632', '0.07506', '654.5512883112981', 9)),
        form('6b08086e07d94c6713481c55', sigs(3, 'signature', [
            ['234.5440975868811', '0.38324', '0.64982', '199.34435858479284'],
            ['172.18515100624208', '0.28135', '0.77674', '98.82545961898667'],
            ['319.2405772710326', '0.52163', '0.78026', '96.0332679810476'],
        ]), eseal('69.80479094847651', '0.11406', '0.07046', '658.1945319545996', 3)),
        form('6b0808d607d94c67134820ae', sigs(2, 'signature', [
            ['240.1284808627592', '0.39237', '0.51467', '306.37837137245685'],
            ['166.60076773036394', '0.27222', '0.64747', '201.2058196767522'],
            ['322.03276890897166', '0.5262', '0.65217', '197.48289749283347'],
        ]), eseal('456.98869807602625', '0.74671', '0.8825', '15.059710480814847', 2)),
        form('6b0fc0e24b20248265295cf2', sigs(3, 'signature', [
            ['239.5155709480637', '0.39137', '0.50453', '314.4116003027996'],
            ['166.76668536113948', '0.27249', '0.62742', '217.0846842160728'],
            ['315.9019008143341', '0.51618', '0.62981', '215.19020048824495'],
        ]), eseal('446.8498948707977', '0.73015', '0.08442', '647.1367121295447', 3)),
    ],
}; // โครง body สร้างครั้งเดียวตอนโหลดไฟล์

// เลขอ้างอิงแบบเดียวกับหน้าเว็บ: GRP-<เวลา base36>-<เลขสุ่ม 4 หลัก> เช่น GRP-MX708R4G-1181
const newRefId = () => `GRP-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

export function createGroupDocumentB2C() {
    const url = `${domain}/api/v1/transaction/group/b2c/v2`;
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