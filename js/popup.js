const popupForm = document.querySelector('.promo-offer-popup');
const bodyWindow = document.querySelector('.page__body');
const closeButton = document.querySelector('.promo-offer-popup__close');
const promoButton = document.querySelector('.main-content__promo-offer-button');

promoButton.addEventListener('click', function (evt) {  
  evt.preventDefault();                              
  popupForm.classList.toggle('promo-offer-popup--close');
  bodyWindow.classList.toggle('page__body--popup');
});


closeButton.addEventListener('click', function (evt) {   
  evt.preventDefault();                                
  popupForm.classList.toggle('promo-offer-popup--close');
  bodyWindow.classList.toggle('page__body--popup');
});

window.addEventListener('keydown', function (evt) {
  if (evt.keyCode === 27) {
    if (popupForm.classList.contains('promo-offer-popup')) {
      evt.preventDefault();
      popupForm.classList.toggle('promo-offer-popup--close');
      bodyWindow.classList.toggle('page__body--popup');
    }
  }
});
