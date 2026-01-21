const d = document;

export default function contactInfoValidations() {
  const $form = d.getElementById("contact-info__form"),
    inputs = $form.querySelectorAll(".contact-info__form *[required]");
  inputs.forEach((input) => {
    const $span = d.createElement("span");
    $span.id = input.name;
    $span.textContent = input.title;
    $span.classList.add("contact-info-error", "none");
    input.insertAdjacentElement("afterend", $span);
  });

  $form.addEventListener("input", () => {
    $form.classList.add("is-touched");
  });

  d.addEventListener("keyup", (e) => {
    if (!e.target.matches(".contact-info__form *[required]")) return;

    const $input = e.target;
    const $error = d.getElementById($input.name);
    const value = $input.value.trim();
    const pattern = $input.pattern || $input.dataset.pattern;

    if (value === "") {
      $error.classList.remove("is-active");
      return;
    }

    /* PATTERN VALIDATION */
    if (pattern) {
      const regex = new RegExp(pattern);
      !regex.test(value)
        ? $error.classList.add("is-active")
        : $error.classList.remove("is-active");
    }
  });
}
