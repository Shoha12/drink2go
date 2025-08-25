const slide = () => {
  const slider = document.querySelector('#hero-slider');
  const slides = document.querySelectorAll('.slide');
  const nextBtn = document.querySelector('.slider__control--next');
  const prevBtn = document.querySelector('.slider__control--prev');
  const dotsContainer = slider.querySelector('.slider__dots');

  const sliderClasses = Array.from(slides).map((item) => item.dataset.bg);

  let currentSlide = 0;

  if (!slider || !slides.length || !nextBtn || !prevBtn || !dotsContainer) {
    return;
  }

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('type', 'button');
    dot.setAttribute('aria-label', `Слайд ${i + 1}`);
    dot.classList.add('slider__dot');
    dot.style.cursor = 'pointer';

    if(i === 0) {
      dot.classList.add('is-active');
    }

    dot.addEventListener('click', () => {
      showSlide(i);
    });

    dotsContainer.append(dot);
  });

  const dots = dotsContainer.querySelectorAll('.slider__dot');

  function showSlide(index) {
    if(index < 0) {
      index = slides.length - 1;
    }
    if(index >= slides.length) {
      index = 0;
    }

    slider.classList.remove(...sliderClasses);

    slider.classList.add(sliderClasses[index]);

    slides.forEach((item) => item.classList.remove('is-active'));
    slides[index].classList.add('is-active');

    dots.forEach((item) => item.classList.remove('is-active'));
    dots[index].classList.add('is-active');

    currentSlide = index;
  }

  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
  });

  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
  });

  showSlide(0);
};

export default slide;
