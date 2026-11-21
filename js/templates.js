// Memuat Template Fetch
function loadTemplate(url, placeholderId) {
    return fetch(url)
        .then(response => response.text())
        .then(data => {
            const placeholder = document.getElementById(placeholderId);
            if (placeholder) {
                placeholder.innerHTML = data;
                applyLanguage(currentLang);
            }
        })
        .catch(err => console.error(`Gagal memuat ${url}:`, err));
}

// Template Header
loadTemplate('template/header.html', 'header-placeholder').then(() => {
    const btnMenu = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btnMenu && menu) {
        btnMenu.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    const btnLang = document.getElementById('btn-lang-toggle');
    const btnMobileLang = document.getElementById('mobile-btn-lang');
    function toggleLanguage() {
        const nextLang = currentLang === 'id' ? 'en' : 'id';
        applyLanguage(nextLang);
    }
    if (btnLang) btnLang.addEventListener('click', toggleLanguage);
    if (btnMobileLang) btnMobileLang.addEventListener('click', toggleLanguage);

    updateLangUI();
});

// Template Konten
loadTemplate('template/experience.html', 'experience-placeholder');
loadTemplate('template/project.html', 'project-placeholder');
loadTemplate('template/contact.html', 'contact-placeholder');
loadTemplate('template/footer.html', 'footer-placeholder');
