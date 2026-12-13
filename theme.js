const themeStorageKey = 'nawang-portfolio-theme';
const themeButtons = document.querySelectorAll('[data-theme-toggle]');
const savedTheme = localStorage.getItem(themeStorageKey);
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : systemTheme;

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;

    themeButtons.forEach(button => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        const nextThemeLabel = nextTheme === 'dark' ? 'gelap' : 'terang';
        button.textContent = theme === 'dark' ? '☀' : '☾';
        button.setAttribute('aria-label', `Gunakan tema ${nextThemeLabel}`);
        button.setAttribute('title', `Ganti ke tema ${nextThemeLabel}`);
        button.setAttribute('aria-pressed', String(theme === 'dark'));
    });
}

applyTheme(initialTheme);

themeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(themeStorageKey, nextTheme);
        applyTheme(nextTheme);
    });
});
