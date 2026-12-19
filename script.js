// The head script applies the initial theme before the page renders.
const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');

function applyTheme() {
    const isDark = preference ? preference === 'dark' : systemTheme.matches;
    root.classList.toggle('dark-mode', isDark);
    toggle.setAttribute('aria-pressed', String(isDark));
}

applyTheme();
systemTheme.addEventListener('change', applyTheme);
toggle.addEventListener('click', () => {
    preference = root.classList.contains('dark-mode') ? 'light' : 'dark';
    applyTheme();
    try {
        localStorage.setItem('theme', preference);
    } catch {
        // The selection still applies for this page view.
    }
});

for (const school of document.querySelectorAll('.univ-name')) {
    const tooltip = document.getElementById(school.getAttribute('aria-describedby'));
    const show = () => { tooltip.hidden = false; };
    school.addEventListener('mouseenter', show);
    school.addEventListener('focus', show);
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        for (const tooltip of document.querySelectorAll('.school-tooltip')) {
            tooltip.hidden = true;
        }
    }
});
