import ShippingInfoComponent from "./components/ShippingInfoComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  new ShippingInfoComponent({
    el: "#shipping-info-wrapper",
    data: {},
    template: `
    <section class="shipping-info" style="height: 100vh">
      <div class="shipping-info__container">
        
      </div>
    </section>
    `,
  }).render();
});





