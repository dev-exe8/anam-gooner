document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger Menu Toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Theme Toggle Functionality
    const themes = ['theme-1', 'theme-2', 'theme-gay-pride', 'theme-femboy-pride'];
    let currentThemeIndex = 0;

    const setInitialTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme && themes.includes(savedTheme)) {
            body.className = savedTheme;
            currentThemeIndex = themes.indexOf(savedTheme);
        } else {
            body.className = themes[0];
            localStorage.setItem('theme', themes[0]);
        }
    };

    setInitialTheme();

    themeToggle.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        const newTheme = themes[currentThemeIndex];
        body.className = newTheme;
        localStorage.setItem('theme', newTheme);
    });

    // Scroll Animation
    const scrollAnimateElements = document.querySelectorAll('.scroll-animate');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    scrollAnimateElements.forEach(el => observer.observe(el));
});