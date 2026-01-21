const d = document;

export default function shippingValidations() {
  const $form = d.getElementById("shipping-info__form");
  if (!$form) return;

  const inputs = $form.querySelectorAll("*[required]");

  inputs.forEach((input) => {
    const $span = d.createElement("span");
    $span.id = input.name;
    $span.textContent = input.title;
    $span.classList.add("shipping-info-error", "none");
    input.insertAdjacentElement("afterend", $span);
  });

  $form.addEventListener("input", () => {
    $form.classList.add("is-touched");
  });

  d.addEventListener("keyup", (e) => {
    if (!e.target.matches(".shipping-info__form *[required]")) return;

    const $input = e.target;
    const $error = d.getElementById($input.name);
    const value = $input.value.trim();
    const pattern = $input.pattern;

    if (value === "") {
      $error.classList.remove("is-active");
      return;
    }

    if (pattern) {
      const regex = new RegExp(pattern);
      !regex.test(value)
        ? $error.classList.add("is-active")
        : $error.classList.remove("is-active");
    }
  });
}
