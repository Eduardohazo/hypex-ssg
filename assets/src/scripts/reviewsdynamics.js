  // Auto-rotate reviews every 5 seconds
  let current = 0;
  const reviews = document.querySelectorAll('.reviews-carousel .reviews-carousel__review');

  function showNextReview() {
    reviews[current].classList.remove('active');
    current = (current + 1) % reviews.length;
    reviews[current].classList.add('active');
  }

  setInterval(showNextReview, 5000);