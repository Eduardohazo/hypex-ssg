import OrderComponent from "./components/OrderComponent.js";

document.addEventListener("DOMContentLoaded", () => {
  new OrderComponent({
    el: "#order-wrapper",
    data: {},
    template: `
    <section class="order">
      <div class="order__container">
        <h1 class="order__title">Your Order</h1>
       
        <table class="order__table">
          <thead class="order__thead">
            <tr class="order__row">
              <th class="order__header">#</th>
              <th class="order__header">Product</th>
              <th class="order__header">Quantity</th>
              <th class="order__header">Price</th>
              <th class="order__header">Total</th>
              <th class="order__header">Status</th>
            </tr>
          </thead>
       
          <tbody class="order__tbody" id="orderTableBody">
            <!-- JS will inject order rows here -->
          </tbody>
        </table>
       
        <div class="order__summary">
          <p class="order__summary-label">Grand Total:</p>
          <p class="order__summary-total" id="orderGrandTotal">$0</p>
        </div>
      </div>
    </section>      
    `,
  }).render();
});

// // TODO: PROVITIONAL CREATING ORDERS - remove later...
//     const co = document.getElementById("co");
//     co.addEventListener("click", () => {
//       this.co();
//     });
