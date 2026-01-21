import contactInfoStore from "../stores/ContactInfoStore.js";
import cartStore from "../stores/cartStore.js";
import contactInfoValidations from '../validators/contactInfoValidator.js';

const ContactInfoComponent = (function () {
  const Constructor = function (options) {
    this.el = document.querySelector(options.el);
    this.data = options.data || {};
    this.template = options.template;
    this.store = contactInfoStore;
  };

  // Render UI
  Constructor.prototype.render = function () {
    if (!this.el) return;
    this.el.innerHTML = this.template;
    // Mount
    this.mount();
  };

  // Mount = lógica + eventos
  Constructor.prototype.mount = function () {
    const root = this.el;
    if (!root) return;

    const container = root.querySelector(".contact-info__container");
    const counter = document.getElementById("floatingCartCount");

    function updateCounter(cart) {
      if (!counter) return;
      counter.textContent = cart.reduce((s, i) => s + i.qty, 0);
    }

    function navigate () {
      window.location.href = "./shipping-info.html";
    }

    function renderContactInfo() {
      if (!container) return;

      const contactInfo = contactInfoStore.getState();

      container.innerHTML = `
      <form class="contact-info__form" id="contact-info__form">
      <div class="contact-info__field">
        <label>Name</label>
        <input
          name="name"
          type="text"
          placeholder="Write your full name"
          title="Field accept only letters and white spaces"
          pattern="^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\\s]+$"
          value="${contactInfo ? contactInfo.name : ""}"
          required
        />
      </div>

      <div class="contact-info__field">
        <label>Phone</label>
        <input
          name="phone"
          type="tel"
          placeholder="Write your phone number"
          title="Field accept only numbers with 10 digits"
          pattern="^\\d{10}$"
          value="${contactInfo ? contactInfo.phone : ""}"
          required
        />
      </div>

      <div class="contact-info__field">
        <label>Email</label>
        <input
          name="email"
          type="email"
          placeholder="Write your email"
          title="Field accept only emails"
          pattern="^[a-z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,15})$"
          value="${contactInfo ?  contactInfo.email : ""}"
          required
        />
      </div>

      <button type="submit" data-action="save-contact-info">Continue</button>
    </form>
    `;
    }

    async function handleSubmit(e) {
      const form = e.target.closest(".contact-info__form");
      if (!form) return;

      e.preventDefault();

      const data = Object.fromEntries(new FormData(form));

      contactInfoStore.dispatch({
        type: "SAVE_CONTACT_INFO",
        payload: data,
      });
    }

    // Event delegation
    root.addEventListener("submit", handleSubmit);

    // Subscriptions
    contactInfoStore.on("saveContactInfo", navigate);
    cartStore.on("cartChanged", updateCounter);

    // Initial updates
    renderContactInfo();
    updateCounter(cartStore.getState());

    // Form validations
    contactInfoValidations();

    // Cleanup
    return () => {
      root.removeEventListener("submit", handleSubmit);
    };
  };

  return Constructor;
})();

export default ContactInfoComponent;





