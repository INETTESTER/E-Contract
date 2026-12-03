import http from 'k6/http';
import { domain, token, authorization } from './env.js';

const pdfBase64 = open('../file/pdf.b64').trim();

export function createSingleDocumentB2B() {
  const url = `${domain}/api/v1/form/b2b`;
  const headers = {
    'Content-Type': 'application/json',
    'Cookie': `access_token=${token}`,
    'Authorization': `Bearer ${authorization}`,
  };
  const payload = JSON.stringify({
    status: '',
    document_ref_id: 'LT-MX2PR7G9-6823',
    estamp_payment: 'internal',
    contract_type: 'b2b',
    co_tax_id: '0202233445566',
    workspace_id: '',
    folder_id: '',
    pdf_base64: pdfBase64, // จาก file/pdf.b64
    pdf_name: '1. สัญญาเช่าสถานที่ระยะสั้น.pdf',
    tax_id: '0202233445566',
    doc_type_id: '6aed3ca485cbe6bddea0fe91',
    form_estamp_id: '689a05fb884a57ecba1ebe34',
    is_draft: false,
    is_enabled: true,
    start_enabled: '',
    end_enabled: '',
    type_code: '1',
    mapping_text: [],
    mapping_checkbox: [],
    mapping_date_time: [],
    mapping_signature: [
      {
        index: 0,
        step_index: 2,
        llx: '0.72866',
        lly: '0.86863',
        urx: '0.23856',
        ury: '0.09848',
        left: '445.94053380096113',
        top: '26.043101431179185',
        scale_X: '445.94053380096113',
        scale_Y: '26.043101431179185',
        width: '146',
        height: '78',
        text: 'ลายเซ็น คนที่ 3',
        required: 'false',
        pageNumber: 1,
        font_family: 'Arial',
        font_size: 14,
        font_weight: 'normal',
        font_style: 'normal',
        text_align: 'left',
        text_decoration: 'none',
        justify_content: 'flex-start',
        underline: false,
        fill: '#000000',
        background_color: 'rgba(239, 68, 68, 0.3)',
        border_color: 'none',
        border_width: '0',
        border_style: 'none',
        border_radius: '0',
        padding: '4',
        margin: '0',
        signatureType: 'normal',
        value: '',
        actorId: '2'
      }
    ],
    mapping_radiobox: [],
    mapping_doc_no: [],
    mapping_more_file: [],
    mapping_eseal: [
      {
        index: 0,
        step_index: 0,
        llx: '0.03475',
        lly: '0.01668',
        urx: '0.23856',
        ury: '0.09848',
        left: '21.268914187291045',
        top: '700.7890152499012',
        scale_X: '21.268914187291045',
        scale_Y: '700.7890152499012',
        width: '146',
        height: '78',
        text: 'ต้นสัญญา',
        required: 'false',
        pageNumber: 1,
        font_family: 'Arial',
        font_size: 14,
        font_weight: 'normal',
        font_style: 'normal',
        text_align: 'left',
        text_decoration: 'none',
        justify_content: 'flex-start',
        underline: false,
        fill: '#000000',
        background_color: 'rgba(239, 68, 68, 0.3)',
        border_color: 'none',
        border_width: '0',
        border_style: 'none',
        border_radius: '0',
        padding: '4',
        margin: '0',
        stampType: 'ต้นสัญญา',
        value: '',
        section: 'มาตรา 26 และมาตรา 28'
      }
    ],
    workflow_id: '',
    mapping_form_id: '',
    flow_data: [
      {
        index: 0,
        section: '26,28',
        action: 'approver',
        validate_type: '',
        validate_data: '',
        selfie_video: false,
        script_video: '',
        type_entity: 'sender',
        co_contract: 'internal',
        assigner_step_index: null,
        entity: [
          {
            name: 'อานนท์ แสงเพชร',
            email: 'worawut.bunr@thai.com',
            nationality: 'thailand',
            is_in_business: true,
            has_ca: true,
            no_edit_mail: false,
            business_id: '175128061064325'
          }
        ],
        cc: [],
        no_edit_mail: false
      },
      {
        index: 1,
        section: '26,28',
        action: 'approver',
        validate_type: '',
        validate_data: '',
        selfie_video: false,
        script_video: '',
        type_entity: 'personal',
        co_contract: 'internal',
        assigner_step_index: null,
        entity: [
          {
            name: 'เจ้าหน้าที่ ทดสอบหนึ่ง',
            id_card: '',
            email: 'testbiz001@thai.com',
            has_ca: false,
            is_in_business: false,
            no_edit_mail: false,
            nationality: 'thailand',
            businessDisplayName: 'บริษัท ซีเคียวโค้ด จำกัด',
            businessId: '175128061064325',
            business_id: '175128061064325'
          }
        ],
        cc: [],
        no_edit_mail: false
      },
      {
        index: 2,
        section: '26,28',
        action: 'signer',
        validate_type: '',
        validate_data: '',
        selfie_video: false,
        script_video: '',
        type_entity: 'personal',
        co_contract: 'internal',
        assigner_step_index: null,
        entity: [
          {
            name: 'อานนท์ แสงเพชร',
            id_card: '',
            email: 'worawut.bunr@thai.com',
            has_ca: false,
            is_in_business: false,
            no_edit_mail: false,
            nationality: 'thailand',
            businessDisplayName: 'บริษัท ซีเคียวโค้ด จำกัด',
            businessId: '175128061064325',
            business_id: '175128061064325'
          }
        ],
        cc: [],
        no_edit_mail: false
      },
      {
        index: 3,
        section: '26,28',
        action: 'approver',
        validate_type: '',
        validate_data: '',
        selfie_video: false,
        script_video: '',
        type_entity: 'personal',
        co_contract: 'external',
        assigner_step_index: null,
        entity: [
          {
            name: 'เจ้าหน้าที่ ทดสอบสอง',
            id_card: '',
            email: 'test.two_2302@thai.com',
            has_ca: false,
            is_in_business: false,
            no_edit_mail: false,
            nationality: 'thailand'
          }
        ],
        cc: [],
        no_edit_mail: false
      },
      {
        index: 4,
        section: '26,28',
        action: 'approver',
        validate_type: '',
        validate_data: '',
        selfie_video: false,
        script_video: '',
        type_entity: 'personal',
        co_contract: 'internal',
        assigner_step_index: null,
        entity: [
          {
            name: 'เจ้าหน้าที่ ทดสอบ',
            id_card: '',
            email: 'worawut.bun@thai.com',
            has_ca: false,
            is_in_business: false,
            no_edit_mail: false,
            nationality: 'thailand',
            businessDisplayName: 'บริษัท ซีเคียวโค้ด จำกัด',
            businessId: '175128061064325',
            business_id: '175128061064325'
          }
        ],
        cc: [],
        no_edit_mail: false
      },
      {
        index: 5,
        section: '26,28',
        action: 'approver',
        validate_type: '',
        validate_data: '',
        selfie_video: false,
        script_video: '',
        type_entity: 'personal',
        co_contract: 'internal',
        assigner_step_index: null,
        entity: [
          {
            name: 'เจ้าหน้าที่ เพนเทส',
            id_card: '',
            email: 'test.pent4@thai.com',
            has_ca: false,
            is_in_business: false,
            no_edit_mail: false,
            nationality: 'thailand',
            businessDisplayName: 'บริษัท เอ็ม บี เค จำกัด (มหาชน)',
            businessId: '2825019174426763',
            business_id: '2825019174426763'
          }
        ],
        cc: [],
        no_edit_mail: false
      }
    ],
    sign_base: '',
    operator: {
      name: '',
      email: '',
      userName: '',
      hasCa: false,
      isInBusiness: false
    },
    location_code: '',
    shop_name: '',
    start_date: '2026-11-23',
    expired_date: '2026-11-23',
    is_extendable: false,
    notify_before_expired: '',
    ref_num: '',
    ref_docs: 'LT-MX2PR7G9-6823',
    transactionId: '',
    internal_seal: true,
    external_seal: false,
    legal_review: 4,
    legal_recheck: true,
    is_renew: false,
    payer: 'internal',
    estamp_payer: {
      name: 'อานนท์ แสงเพชร',
      email: 'worawut.bunr@thai.com',
      tax_payer_party: 'internal'
    }
  });
  const response = http.post(url, payload, { headers, timeout: '300s' });
  // console.log(response.body);
  return response;
}