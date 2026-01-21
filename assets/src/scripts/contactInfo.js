import ContactInfoComponent from "./components/ContactInfoComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  new ContactInfoComponent({
    el: "#contact-info-wrapper",
    data: {},
    template: `
    <section class="contact-info" style="height: 100vh">
      <div class="contact-info__container">
        
      </div>
    </section>
    `,
  }).render();
});
