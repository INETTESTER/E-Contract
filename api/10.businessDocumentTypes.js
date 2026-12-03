import http from 'k6/http';
import { domain, token } from './env.js';

export function businessDocumentTypes() {
  const url = `${domain}/api/v1/business/document-type?business_id=175128061064325`;
  const headers = {
    'Cookie': `access_token=${token}`,
  };
  const response = http.get(url, { headers });
  //console.log(response.body);
  return response;
}
