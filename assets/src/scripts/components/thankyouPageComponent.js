import cartStore from "../stores/cartStore.js";
import ThanyouPageStore from "../stores/cartStore.js";


const ThankyouPageComponent = (function () {
  const Constructor = function (options) {
    console.log(options);
    this.el = document.querySelector(options.el);
    this.template = options.template;
    this.store = thankyouPageStore;
  };

  Constructor.prototype.render = function () {
    if (!this.el) return;
    this.el.innerHTML = this.template;
    this.mount();
  };

  Constructor.prototype.mount = function () {
    const root = this.el;
  };

  return Constructor;
})();

export default ThankyouPageComponent;




