document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('burgerBtn');
  const nav = document.getElementById('mainNav');
  
  burgerBtn.addEventListener('click', () => {
    nav.classList.toggle('header__nav--open');
  });
});
