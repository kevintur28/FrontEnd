const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const buyButton = document.querySelector('.component-row button');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
}

if (buyButton) {
    buyButton.addEventListener('click', () => {
        buyButton.textContent = 'Boton claro';
    });
}
