document.addEventListener("DOMContentLoaded", function () {

  // Services Appears with Scroll-triggered animation 
  const serviceCards = document.querySelectorAll('.services-grid__service-card');

  const observerOptions = {
    threshold: [0.3, 0.7] // 0 for any part visible, 1 for completely out of view
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.intersectionRatio > 0.3) {
        // When any part of the card enters the viewport, make it appear
        entry.target.classList.remove('opacity-0', 'translate-x-10');
        entry.target.classList.add('opacity-100', 'translate-x-0');
      } else {
        // When no part of the card is visible, make it disappear
        entry.target.classList.remove('opacity-100', 'translate-x-0');
        entry.target.classList.add('opacity-0', 'translate-x-10');
      }
    });
  }, observerOptions);
    
  serviceCards.forEach(card => {
    observer.observe(card);
  });

});
