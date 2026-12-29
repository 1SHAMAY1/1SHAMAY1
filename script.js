// Minimal progressive enhancement:
// 1. Mobile navigation toggle
// 2. Active section indicator
// 3. Optional theme mode cycle (Auto -> Light -> Dark -> Auto), defaulting to device theme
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

const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const modes = ['auto', 'light', 'dark'];
const labels = { auto: 'Auto', light: 'Light', dark: 'Dark' };
const ariaLabels = {
    auto: 'Theme mode: Auto (follows device)',
    light: 'Theme mode: Light',
    dark: 'Theme mode: Dark'
};

function getThemeMode() {
    const attr = root.getAttribute('data-theme');
    return (attr === 'light' || attr === 'dark') ? attr : 'auto';
}

function applyThemeMode(mode) {
    if (mode === 'auto') {
        root.removeAttribute('data-theme');
        try { localStorage.removeItem('theme'); } catch (e) {}
    } else {
        root.setAttribute('data-theme', mode);
        try { localStorage.setItem('theme', mode); } catch (e) {}
    }
    if (themeToggle) {
        themeToggle.textContent = labels[mode];
        themeToggle.setAttribute('aria-label', ariaLabels[mode]);
    }
}

if (themeToggle) {
    const current = getThemeMode();
    themeToggle.textContent = labels[current];
    themeToggle.setAttribute('aria-label', ariaLabels[current]);

    themeToggle.addEventListener('click', () => {
        const next = modes[(modes.indexOf(getThemeMode()) + 1) % modes.length];
        applyThemeMode(next);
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
