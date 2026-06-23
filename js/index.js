const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
}

document.querySelectorAll('.topic-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
        card.style.borderColor = '#2563eb';
    });

    card.addEventListener('mouseleave', () => {
        card.style.borderColor = '#dce3ed';
    });
});
