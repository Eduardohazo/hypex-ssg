import fs from "fs";

export function renderPage({ title, body, page }) {
  // Cargar base.json
  const baseData = JSON.parse(fs.readFileSync("./data/base.json", "utf8"));

  let scriptsToLoad = [];

  // Conditionaly render script tags on html pages
  switch (page) {
    case "index":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "smoothScroll",
        "reviewsDynamics",
        // "chatBotScript",
        "book",
        "api",
        "error",
      ];
      break;

    case "about":
      scriptsToLoad = ["headerDynamics", "burguerMenu", "api", "error"];
      break;

    case "women":
    case "men":
    case "kids":
      scriptsToLoad = [
        "headerDynamics",
        "burguerMenu",
        "categoriesDynamics",
        "renderProductsPerCategory",
        "api",
        "error",
      ];
      break;

    case "login":
      scriptsToLoad = [
        "headerDynamics",
        "burguerMenu",
        "login",
        "cart",
        "api",
        "error",
      ];
      break;

    case "contact":
      scriptsToLoad = ["headerDynamics", "burguerMenu", "contactUs", "error"];
      break;

    case "product":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "api",
        "cart",
        "product",
        "error",
      ];
      break;

    case "cart":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "api",
        "cart",
        "error",
      ];
      break;

    case "order":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "api",
        "cart",
        "order",
        "error",
        // "stripe"
      ];
      break;

    case "contactInfo":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "api",
        "cart",
        "order",
        "contactInfo",
        "error",
      ];
      break;

    case "shippingInfo":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "api",
        "cart",
        "order",
        "shippingInfo",
        "error",
      ];
      break;

    case "paymentMethod":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "api",
        "cart",
        "order",
        "paymentMethod",
        "error",
      ];
      break;

    case "thankyouPage":
      scriptsToLoad = [
        "headerDynamics",
        "categoriesDynamics",
        "burguerMenu",
        "api",
        "cart",
        "order",
        "thankyouPage",
        "error",
      ];
      break;

    case "blogs":
      scriptsToLoad = [
        "headerDynamics",
        "burguerMenu",
        "blogs",
        "cart",
        "api",
        "error",
      ];
      break;

    case "post":
      scriptsToLoad = [
        "headerDynamics",
        "burguerMenu",
        "posts",
        "cart",
        "api",
        "error",
      ];
      break;

    default:
      scriptsToLoad = [
        "headerDynamics",
        "burguerMenu",
        "smoothScroll",
        "error",
      ];
  }

  let scriptsHTML = "";

  scriptsToLoad.forEach((key) => {
    const script = baseData.scripts[key];
    if (script) {
      scriptsHTML += `<script type="module" src="${script.src}"></script>\n`;
    }
  });

  // Creating head
  // TODO: Remove tailwind cdn
  const head = `
<meta charset="${baseData.head.charset}">
<meta name="viewport" content="${baseData.head.viewport}">
<title>${title}</title>
<link rel="stylesheet" href="${baseData.head.styles}">
<link rel="stylesheet" href="${baseData.head.chatStyles}">
<link rel="stylesheet" href="${baseData.head.postsCss}">
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
`;

  function renderNav(navItems) {
    return `
    <ul class="header__list">
      ${navItems
        .map((item) => {
          if (item.submenu && item.submenu.length > 0) {
            return `
            <li class="header__item header__item--dropdown">
              <button class="header__link header__link--dropdown" type="button" id="header-categories-dropdown">
                ${
                  item.name
                }<i class="header__icon fa-solid fa-chevron-down"></i>
              </button>
              <ul class="header__dropdown">
                ${item.submenu
                  .map(
                    (sub) => `
                  <li class="header__dropdown-item"><a href="${sub.link}" class="header__link header__dropdown-link">${sub.name}</a></li>
                `
                  )
                  .join("")}
              </ul>
            </li>
          `;
          } else {
            return `
            <li class="header__item">
              <a class="header__link" href="${item.link}">${item.name}</a>
            </li>
          `;
          }
        })
        .join("")}
    </ul>
  `;
  }

  const navHtml = renderNav(baseData.header.nav);

  // Creating header
  const header = `
<header id="header" class="header">
  <div class="header__logo">
    <a href="${baseData.header.logoHref}">
      <img class="header__logo-image" src="${baseData.header.logoPath}" alt="Logo" />
    </a>
  </div>
  <nav class="header__nav" id="mainNav">
    ${navHtml}
  </nav>
  <div class="header__actions">
    <button class="header__button">
      <a class="header__contact" href="./login.html">
        Login
      </a>
    </button>
    <button class="header__button">
      <a class="header__contact" href="./cart.html">
        Cart
      </a>
    </button>
  </div>
  <div class="header__burger" id="burgerBtn">
    <div class="header__burger-lines">
      <span class="header__burger-line"></span>
      <span class="header__burger-line"></span>
      <span class="header__burger-line"></span>
    </div>
  </div>

  <div class="socials" id="socials">
    <div class="socials__container">
      <a href="https://www.instagram.com/hypex.dev/" class="socials__a">
        <i class="socials__i fab fa-instagram"></i>
      </a>
      <a href="https://www.facebook.com/profile.php?id=61580674615142" class="socials__a">
        <i class="socials__i fab fa-facebook"></i>
      </a>
      <a class="socials__a">
        <i class="socials__i fab fa-whatsapp"></i>
      </a>
      <a href="https://x.com/HypexU67894" class="socials__a">
        <i class="socials__i fab fa-tiktok"></i>
      </a>
    </div>
  </div>

</header>
`;
  // TODO: UP HERE UNDER </header> tag!

  // TODO: Put this BOT code on the TODO up here!
  {
    /* <button id="chat-toggle" class="chat-toggle">🤖</button>

<div id="chat-container" class="chat-container">
  <div id="chat-box" class="chat-bot__conversation"></div>
  <form id="chat-form" class="chat-bot__form">
    <input class="chat-bot__input" type="text" id="user-input" placeholder="Escribe tu mensaje..." autocomplete="off" required />
    <button class="chat-bot__button" type="submit" id="send-btn">Enviar</button>
  </form>
</div> */
  }

  // Creating footer
  const footer = `
<footer id="footer">
  <div class="footer-container">
    
    <!-- Contact Info -->
    <div class="footer-contact">
      <h3 class="footer-heading">Visit Us</h3>
      <p class="footer-text">${baseData.footer.footerInfo.address}</p>
      <p class="footer-text">Phone: 
        <a href="tel:${baseData.footer.footerInfo.phone}" class="footer-link">
        ${baseData.footer.footerInfo.phone}
        </a>
      </p>
      <p class="footer-text">Email: 
        <a href="mailto:${
          baseData.footer.footerInfo.email
        }" class="footer-link">
        ${baseData.footer.footerInfo.email}
        </a>
      </p>
    </div>
    
    <!-- Quick Links -->
    <div class="footer-links">
      <h3 class="footer-heading">Quick Links</h3>
      <ul class="footer-link-list">
        ${baseData.footer.footerLinks.quickLinks
          .map(
            (item) => `
           <li>
             <a class="footer-link" href="${item.link}">${item.text}</a>
           </li>`
          )
          .join("")}
      </ul>
    </div>
    
    <!-- Social Media -->
    <div class="footer-social">
      <h3 class="footer-heading">Follow Us</h3>
      <ul class="footer-social-icons">
        ${baseData.footer.footerLinks.social
          .map(
            (item) => `
           <li>
             <a class="footer-link" href="${item.url}" target="_blank">
                <i class="${item.iconClass} fa-lg"></i>
             </a>
           </li>`
          )
          .join("")}
      </ul>
    </div>
  </div>

  ${
    page == "index" || page == "about"
      ? ""
      : `
    <div class="floating-cart" onclick="window.location.href='./cart.html'">
      <span class="floating-cart__icon">🛒</span>
      <span class="floating-cart__count" id="floatingCartCount">0</span>
    </div>
  `
  }

  <!-- Copyright -->
  <div class="footer-bottom">
    &copy; ${baseData.footer.footerInfo.currentYear} ${
    baseData.footer.footerInfo.companyName
  }. All rights reserved.
  </div>
</footer>
`;

  // Return full page
  return `<!DOCTYPE html>
<html lang="en">
<head>
  ${head}
</head>
<body>
  ${header}

  <main>
    <!-- GLOBAL UI -->
    <div id="error-wrapper"></div>

    <!-- PAGE UI -->
    ${body}
  </main>

  ${footer}
  ${scriptsHTML}
</body>
</html>`;
}

//  TODO: Add this above ${scriptsHTML} when implementing payments
  // <script src="https://js.stripe.com/v3/"></script>
