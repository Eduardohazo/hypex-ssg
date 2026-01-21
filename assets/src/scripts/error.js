import ErrorComponent from "./components/ErrorComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  new ErrorComponent({
    el: "#error-wrapper",
    data: {},
    // ErrorBox:
    template: `
    <section class="error hidden">
        <p data-error-message></p>
        <button data-error-close>✕</button>
    </section>
    `,
  }).render();
});





