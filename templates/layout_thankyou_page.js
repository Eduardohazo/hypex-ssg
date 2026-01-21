// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/thankyou-page.json', 'utf8'));

export default function shippingInfo() {
  const body = `
    <div class="thakyou-page-wrapper" id="thakyou-page-wrapper"></div>
  `;

  return renderPage({
    title: pageData.title,
    body,
    page: "thankyouPage"
  });
}













