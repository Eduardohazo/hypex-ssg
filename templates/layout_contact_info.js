// templates/layoutCart.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/contact-info.json', 'utf8'));

export default function contactInfo() {
  const body = `
    <div class="contact-info-wrapper" id="contact-info-wrapper"></div>
  `;

  return renderPage({
    title: pageData.title,
    body,
    page: "contactInfo"
  });
}













