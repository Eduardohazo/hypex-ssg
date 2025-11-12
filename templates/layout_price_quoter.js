// templates/layout-contact.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

// Leer los datos de la página desde content/contact.json
const pageData = JSON.parse(fs.readFileSync('./content/price-quoter.json', 'utf8'));

export default function layoutContact() {
  const body = `
  <main class="main">
    <h1 class="main__title">${pageData.title}</h1>
    <label class="main__label" for="categoryDropdown">${pageData.labelSelectCategory}</label>
    <div id="categoryDropdown" class="main__dropdown">
      <button id="dropdownToggle" class="main__dropdown-toggle">${pageData.selectButtonText}</button>
      <ul id="dropdownList" class="main__dropdown-list"></ul>
    </div>

    <div id="componentsSection" class="main__section" style="display:none">
      <h2 class="main__section-title">${pageData.defaultComponents}</h2>
      <ul id="defaultComponents" class="main__list"></ul>

      <h2 class="main__section-title">${pageData.h2OptionalComponents}</h2>
      <div id="optionalComponents"></div>
    </div>

    <h2 class="main__total">Total: $<span id="totalPrice">0</span> MXN</h2>
  </main>
  `;
  return renderPage({ title: pageData.title, body, postsCss: pageData.postsCss });
}



