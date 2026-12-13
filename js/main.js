const html = document.documentElement;
const themeButtons = [
    document.getElementById('theme-toggle-desktop'),
    document.getElementById('theme-toggle-mobile')
].filter(Boolean);
const themeIcons = [
    document.getElementById('theme-icon-desktop'),
    document.getElementById('theme-icon-mobile')
].filter(Boolean);

function applyTheme(theme) {
    const isDark = theme === 'dark';
    html.classList.toggle('dark', isDark);
    themeIcons.forEach((icon) => {
        icon.textContent = isDark ? 'light_mode' : 'dark_mode';
    });
    localStorage.setItem('theme', theme);
}

applyTheme(localStorage.getItem('theme') || 'dark');

themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const nextTheme = html.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(nextTheme);
    });
});

// ScrollSpy sincronizado con Navigation Rail (escritorio) y Navigation Bar (móvil)
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('main section[id]');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navItems.forEach((item) => {
                    item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
                });
            }
        });
    },
    { rootMargin: '-20% 0px -65% 0px' }
);

sections.forEach((section) => observer.observe(section));

// M3 Filter Chips en Skills
const chips = document.querySelectorAll('.skill-chip');
const skillCards = document.querySelectorAll('.skill-card');

chips.forEach((chip) => {
    chip.addEventListener('click', () => {
        const filter = chip.dataset.filter;

        chips.forEach((c) => {
            c.classList.remove('active', 'bg-m3-secondaryContainer', 'text-m3-onSecondaryContainer');
            c.classList.add('border', 'border-m3-outlineVariant', 'text-m3-onSurfaceVariant');
            const check = c.querySelector('.material-symbols-outlined');
            if (check) check.remove();
        });

        chip.classList.add('active', 'bg-m3-secondaryContainer', 'text-m3-onSecondaryContainer');
        chip.classList.remove('border', 'border-m3-outlineVariant', 'text-m3-onSurfaceVariant');
        chip.insertAdjacentHTML('afterbegin', '<span class="material-symbols-outlined text-[16px]">check</span>');

        skillCards.forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('hidden', !match);
        });
    });
});