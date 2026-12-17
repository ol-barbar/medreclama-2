const doctorSlider = document.querySelector('.main-content__doctor-list');
const doctorPrevButton = document.querySelector('.main-content__doctor-button--prev');
const doctorNextButton = document.querySelector('.main-content__doctor-button--next');

doctorPrevButton.addEventListener('click', () => {
  doctorSlider.scrollBy({
    left: -doctorSlider.clientWidth,
    behavior: 'smooth',
  });
});

doctorNextButton.addEventListener('click', () => {
  doctorSlider.scrollBy({
    left: doctorSlider.clientWidth,
    behavior: 'smooth',
  });
});

const reviewSlider = document.querySelector('.main-content__review-list');
const reviewPrevButton = document.querySelector('.main-content__review-button--prev');
const reviewNextButton = document.querySelector('.main-content__review-button--next');

reviewPrevButton.addEventListener('click', () => {
  reviewSlider.scrollBy({
    left: -reviewSlider.clientWidth,
    behavior: 'smooth',
  });
});

reviewNextButton.addEventListener('click', () => {
  reviewSlider.scrollBy({
    left: reviewSlider.clientWidth,
    behavior: 'smooth',
  });
});
