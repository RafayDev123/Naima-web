const navbar = document.querySelector('.navbar.sticky');

window.addEventListener('scroll', () => {
  if (window.scrollY > 0) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


var owl = $('.owl-carousel');
owl.owlCarousel({
  margin: 27,
  loop: true,
  navText: [
    '<span class="custom-prev">←</span>',
    '<span class="custom-next">→</span>'
  ],
  nav: true,
  responsive: {
    0: {
      items: 1
    },
    600: {
      items: 2
    },
    1000: {
      items: 4
    }
  }
})

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[i].classList.add("active");
  dots[i].classList.add("active");
}

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    showSlide(index);
  });
});

// auto slide
// setInterval(() => {
//   index = (index + 1) % slides.length;
//   showSlide(index);
// }, 3000);