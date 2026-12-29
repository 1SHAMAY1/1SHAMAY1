// Minimal progressive enhancement: mobile menu toggle + active section highlight.
// Content renders at 100% visibility even with JavaScript disabled.

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            siteNav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                const id = `#${entry.target.id}`;
                navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
            }
        }
    }, { rootMargin: '-25% 0px -65% 0px' });

    sections.forEach(section => observer.observe(section));
}
