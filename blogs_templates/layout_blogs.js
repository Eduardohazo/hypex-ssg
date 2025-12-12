// templates/layout-home.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

// Leer los datos de la página desde content/index.json
const pageData = JSON.parse(fs.readFileSync('./content/blogs.json', 'utf8'));

export default function layoutBlogs() {
  const body = `  
    <div class="blog-list">
      {{posts}}
      <p><a href="index.html" class="back-link">← Back to home</a></p>
    </div>
`;
  return renderPage({ title: pageData.title, body, postsCss: pageData.postsCss, page: "blogs" });
}
