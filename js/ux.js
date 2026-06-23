const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const timelineItems = document.querySelectorAll('.timeline div');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
}

timelineItems.forEach((item) => {
    item.addEventListener('click', () => {
        item.style.background = '#ecfeff';
        item.style.borderRadius = '8px';
    });
});
