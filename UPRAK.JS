document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const header = document.querySelector('.main-header');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('is-open');
            
            menuToggle.setAttribute('aria-expanded', isOpen);
            
            menuToggle.textContent = isOpen ? '✕' : '☰';
        });

        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('is-open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.textContent = '☰';
            });
        });
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.style.height = '65px';
            header.style.boxShadow = '0 10px 15px -3px rgba(15, 23, 42, 0.05)';
        } else {
            header.style.height = '80px';
            header.style.boxShadow = 'none';
        }
    });
});