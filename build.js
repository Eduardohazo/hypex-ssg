// build.js
import fs from "fs";
import fsPromises from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { fileURLToPath } from "url";
import layoutHome from "./templates/layout_home.js";
import layoutAbout from "./templates/layout_about.js";
import layoutContact from "./templates/layout_contact.js";
import layoutBlogs from "./blogs_templates/layout_blogs.js";
import layoutPosts from "./blogs_templates/layout_post.js";
import layoutWomen from "./templates/layout_women.js";
import layoutMen from "./templates/layout_men.js";
import layoutKids from "./templates/layout_kids.js";
import layoutLogin from "./templates/layout_login.js";
import layoutCart from "./templates/layout_cart.js";
import layoutOrder from "./templates/layout_order.js";
import layoutPaymentMethod from "./templates/layout_payment_method.js";
import layoutContactInfo from "./templates/layout_contact_info.js";
import layoutShippingInfo from "./templates/layout_shipping_info.js";
import layoutProduct from "./templates/layout_product.js";
import layoutThankyouPage from "./templates/layout_thankyou_page.js";

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories
const postsDir = path.join(__dirname, "/blog/posts");
const distDir = path.join(__dirname, "dist");
const templatesDir = path.join(__dirname, "/blog/templates");

// Sync build: pages that don't require async
function buildStaticPages() {
  fs.writeFileSync(path.join(distDir, "index.html"), layoutHome());
  fs.writeFileSync(path.join(distDir, "about.html"), layoutAbout());
  fs.writeFileSync(path.join(distDir, "contact.html"), layoutContact());
  fs.writeFileSync(path.join(distDir, "women.html"), layoutWomen());
  fs.writeFileSync(path.join(distDir, "kids.html"), layoutKids());
  fs.writeFileSync(path.join(distDir, "men.html"), layoutMen());
  fs.writeFileSync(path.join(distDir, "login.html"), layoutLogin());
  fs.writeFileSync(path.join(distDir, "cart.html"), layoutCart());
  fs.writeFileSync(path.join(distDir, "product.html"), layoutProduct());
  fs.writeFileSync(path.join(distDir, "order.html"), layoutOrder());
  fs.writeFileSync(path.join(distDir, "payment-method.html"), layoutPaymentMethod());
  fs.writeFileSync(path.join(distDir, "contact-info.html"), layoutContactInfo());
  fs.writeFileSync(path.join(distDir, "shipping-info.html"), layoutShippingInfo());
  fs.writeFileSync(path.join(distDir, "thankyou-page.html"), layoutThankyouPage());
  console.log("Static pages built successfully!");
}

// Main async function
async function buildBlog() {
  try {
    // Ensure dist folder exists
    await fsPromises.mkdir(distDir, { recursive: true });

    // Write blogs.html from layout
    const htmlBlogs = layoutBlogs();
    await fsPromises.writeFile(
      path.join(templatesDir, "blogs.html"),
      htmlBlogs
    );

    const htmlPosts = layoutPosts();
    await fsPromises.writeFile(path.join(templatesDir, "post.html"), htmlPosts);

    // Load templates
    const indexTemplate = await fsPromises.readFile(
      path.join(templatesDir, "blogs.html"),
      "utf-8"
    );
    const postTemplate = await fsPromises.readFile(
      path.join(templatesDir, "post.html"),
      "utf-8"
    );

    // Read all Markdown blog posts
    const files = (await fsPromises.readdir(postsDir)).filter((f) =>
      f.endsWith(".md")
    );
    const posts = [];

    for (const file of files) {
      const filePath = path.join(postsDir, file);
      const fileContent = await fsPromises.readFile(filePath, "utf-8");

      const { data, content } = matter(fileContent);
      const htmlContent = marked(content);
      const slug = file.replace(/\.md$/, "");

      const postHtml = postTemplate
        .replace(/{{title}}/g, data.title)
        .replace(/{{content}}/g, htmlContent);

      await fsPromises.writeFile(path.join(distDir, `${slug}.html`), postHtml);

      posts.push({
        title: data.title,
        date: data.date,
        slug,
        image: data.image,
        excerpt: data.excerpt,
      });
    }

    // Sort and generate blog index
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));
    const postsList = posts
      .map(
        (post) => `
      <article class="blog-card">
        <img src="${post.image}" alt="${post.title}" class="blog-thumb">
        <div class="blog-content">
          <h2><a href="${post.slug}.html">${post.title}</a></h2>
          <time>${post.date}</time>
          <p>${post.excerpt}</p>
          <a href="${post.slug}.html" class="read-more">Read more →</a>
        </div>
      </article>
    `
      )
      .join("\n");

    const indexHtml = indexTemplate.replace("{{posts}}", postsList);
    await fsPromises.writeFile(path.join(distDir, "blogs.html"), indexHtml);

    console.log("Blog built successfully!");
  } catch (err) {
    console.error("Blog build failed:", err);
  }
}

// Run everything
buildStaticPages();
await buildBlog();



