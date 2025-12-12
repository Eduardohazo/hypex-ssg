// templates/layoutLogin.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

const pageData = JSON.parse(fs.readFileSync('./content/login.json', 'utf8'));

export default function layoutLogin() {
  const body = `
    <section class="login-section">
      <div class="login-card">
        <h1 class="login-card__title">Login</h1>
        <form id="loginForm" class="login-card__form">
          <input type="email" id="email" placeholder="Email" required class="login-card__input" />
          <input type="password" id="password" placeholder="Contraseña" required class="login-card__input" />
          <button type="submit" class="login-card__button">Login</button>
        </form>
        <p class="login-card__text">
          Do you want to have an account? <a href="register.html">Register</a>
        </p>
      </div>
    </section>
  `;

  return renderPage({ title: "Login | " + pageData.title, body, page: "login" });
}
