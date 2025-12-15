// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/order.json', 'utf8'));

export default function orderCart() {
  const body = `
    <div class="order-wrapper" id="order-wrapper"></div>
  `;

  return renderPage({
    title: pageData.title,
    body,
    page: "order"
  });
}













