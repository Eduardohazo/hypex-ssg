// templates/layout-home.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

// Leer los datos de la página desde content/index.json
const pageData = JSON.parse(fs.readFileSync('./content/posts.json', 'utf8'));

export default function layoutBlogs() {
  const body = `  
  <div class="">
    <div class="post-content">
      {{content}}
      <a href="blogs.html" class="back-link">← Back to all posts</a>
    </div>
  </div>
`;
  return renderPage({ title: pageData.title, body, postsCss: pageData.postsCss, page: "post" });
}
