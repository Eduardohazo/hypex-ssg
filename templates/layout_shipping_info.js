// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/shipping-info.json', 'utf8'));

export default function shippingInfo() {
  const body = `
    <div class="shipping-info-wrapper" id="shipping-info-wrapper"></div>
  `;

  return renderPage({
    title: pageData.title,
    body,
    page: "shippingInfo"
  });
}













