import errorStore from "../stores/errorStore.js";

const ErrorComponent = (function () {
  const Constructor = function (options) {
    this.el = document.querySelector(options.el);
    this.template = options.template;
    this.store = errorStore;
  };

  // Render UI
  Constructor.prototype.render = function () {
    if (!this.el) return;
    this.el.innerHTML = this.template;
    this.mount();
  };

  // Mount = logic + events
  Constructor.prototype.mount = function () {
    const root = this.el;
    if (!root) return;

    const errorBox = root.querySelector(".error");
    const messageEl = errorBox.querySelector("[data-error-message]");
    const closeBtn = errorBox.querySelector("[data-error-close]");

    function renderError(error) {
      if (!error) {
        errorBox.classList.add("hidden");
        return;
      }

      messageEl.textContent = error.message || "Something went wrong";

      errorBox.classList.remove("hidden");
    }

    function handleClose() {
      errorStore.clearError();
    }

    closeBtn.addEventListener("click", handleClose);

    errorStore.on(renderError);
    renderError(errorStore.getState());
  };

  return Constructor;
})();

export default ErrorComponent;
