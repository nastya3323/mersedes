const burger = document.querySelector('.humburger-menu');
const menu = document.querySelector('.menu');

const toggleMenu = () => {
  menu.classList.toggle('menu-active');
  burger.classList.toggle('humburger-menu-active');
};

burger.addEventListener('click', toggleMenu);

menu.addEventListener('click', (event) => {
  if (event.target.classList.contains('menu-list__link')) {
    toggleMenu();
  }
});
