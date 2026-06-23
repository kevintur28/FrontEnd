const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const demoButton = document.querySelector('.demo-button');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
}

if (demoButton) {
    demoButton.addEventListener('click', () => {
        demoButton.textContent = 'Interaccion activa';
        demoButton.style.background = '#14b8a6';
    });
}
