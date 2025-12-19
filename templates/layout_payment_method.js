// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/payment-method.json', 'utf8'));

export default function paymentMethod() {
  const body = `
    <div class="payment-method-wrapper" id="payment-method-wrapper"></div>
  `;

  return renderPage({
    title: pageData.title,
    body,
    page: "paymentMethod"
  });
}













