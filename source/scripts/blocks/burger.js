const initBurger = () => {
  const burgerElement = document.querySelector('.burger');
  const menu = document.querySelector('.menu-list');

  if (!burgerElement || !menu) {
    return;
  }

  burgerElement.addEventListener('click', () => {
    burgerElement.classList.toggle('burger--active');
    menu.classList.toggle('menu-list--active');
  });
};

export default initBurger;
