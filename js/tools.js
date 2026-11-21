let currentToolCategory = 'all';

function filterTools(category) {
    currentToolCategory = category;

    const badges = document.querySelectorAll('.tool-badge');
    badges.forEach(badge => {
        const badgeCat = badge.getAttribute('data-category');
        if (category === 'all' || badgeCat === category) {
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    });

    document.querySelectorAll('.tool-filter-option').forEach(opt => {
        if (opt.getAttribute('data-category') === category) {
            opt.classList.add('bg-blue-600', 'text-white', 'border-blue-400');
            opt.classList.remove('bg-white/5', 'text-slate-300', 'border-white/10');
        } else {
            opt.classList.remove('bg-blue-600', 'text-white', 'border-blue-400');
            opt.classList.add('bg-white/5', 'text-slate-300', 'border-white/10');
        }
    });
}

function initToolsFilterBar() {
    const toggleBtn = document.getElementById('tools-toggle-btn');
    const categoryBar = document.getElementById('tools-category-bar');
    const toggleIcon = document.getElementById('tools-toggle-icon');
    const options = document.querySelectorAll('.tool-filter-option');

    if (!toggleBtn || !categoryBar) return;

    toggleBtn.addEventListener('click', () => {
        const isHidden = categoryBar.classList.contains('hidden');
        if (isHidden) {
            categoryBar.classList.remove('hidden');
            categoryBar.classList.add('flex');
            if (toggleIcon) toggleIcon.classList.add('rotate-180');
        } else {
            categoryBar.classList.add('hidden');
            categoryBar.classList.remove('flex');
            if (toggleIcon) toggleIcon.classList.remove('rotate-180');
        }
    });

    options.forEach(opt => {
        opt.addEventListener('click', () => {
            const cat = opt.getAttribute('data-category') || 'all';
            filterTools(cat);
        });
    });

    filterTools('all');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToolsFilterBar);
} else {
    initToolsFilterBar();
}
