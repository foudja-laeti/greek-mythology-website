const carousel = document.querySelector('.carousel');
const slides = carousel.querySelector('.slides');
const slideWidth = carousel.offsetWidth;
const prevButton = carousel.querySelector('.prev');
const nextButton = carousel.querySelector('.next');
const numSlides = slides.children.length;

let currentSlide = 0;

function goToSlide(slideNumber) {
  slides.style.transform = `translateX(-${slideNumber * (slideWidth / numSlides) * 100}%)`;
  currentSlide = slideNumber;
}

nextButton.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % numSlides; // Loop back to the beginning
  goToSlide(currentSlide);
});

prevButton.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + numSlides) % numSlides; // Loop to the end
  goToSlide(currentSlide);
});

// Optional: Automatic sliding
setInterval(() => {
  currentSlide = (currentSlide + 1) % numSlides;
  goToSlide(currentSlide);
}, 3000); // Change slide every 3 seconds
