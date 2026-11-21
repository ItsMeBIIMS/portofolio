const translations = {
    id: {
        nav_home: "Beranda",
        nav_about: "Tentang",
        nav_experience: "Pengalaman",
        nav_works: "Projek",
        nav_contact: "Kontak",
        hero_btn_project: "Projek",
        hero_btn_contact: "Kontak",
        hero_degree: "Lulusan Sistem Informasi <span class='mx-1.5 opacity-40'>•</span> Universitas Tadulako Pada Tahun 2026",
        hero_scroll: "Scroll ke bawah",
        about_intro: "Pengantar",
        about_title: "Tentang Saya",
        about_desc1: "Lulusan S1 Sistem Informasi yang memiliki ketertarikan dan kompetensi di bidang Data Analytics, Web Developer serta pengembangan teknologi informasi. Memiliki pengalaman dalam pengolahan dan analisis data, visualisasi data, serta data storytelling melalui pengalaman sebagai Junior Data Scientist. Selain itu, memiliki pengalaman dalam pengelolaan data operasional, pemantauan layanan pelanggan, dan pengembangan Chatbot Telegram untuk mengotomatisasi proses pelaporan harian.",
        about_desc2: "Memiliki kemampuan berpikir analitis, serta adaptif terhadap perkembangan teknologi. Didukung dengan kemampuan komunikasi, kerja sama tim, dan kemauan untuk terus belajar serta mengembangkan kompetensi profesional.",
        about_tools: "Tools",
        exp_badge: "Perjalanan Saya",
        exp_title: "Pengalaman",
        exp_job1_role: "Junior Data Scientist",
        exp_job1_desc: "Menangani pengolahan, analisis, visualisasi data, dan data storytelling, serta mendukung kebutuhan proyek sebagai Junior Data Scientist.",
        exp_job2_role: "Internship",
        exp_job2_desc: "Membantu mengelola dan menginput data, memantau laporan gangguan layanan pelanggan, serta berkontribusi mengembangkan Chatbot Telegram yang terintegrasi dengan grup untuk mengotomatisasi pelaporan pencapaian harian.",
        exp_view_detail: "Lihat Detail",
        proj_badge: "Projek",
        proj_title: "Beberapa Projek",
        proj1_title: "Visualisasi Karhutla Indonesia",
        proj1_desc: "Proyek visualisasi data kebakaran hutan dan lahan (Karhutla) di Indonesia menggunakan Microsoft Power BI. Dashboard menyajikan informasi mengenai luas kebakaran berdasarkan provinsi, tren perkembangan tahunan, serta persebaran wilayah terdampak untuk membantu memahami pola kejadian Karhutla.",
        proj2_title: "Bot Telegram Laporan",
        proj2_desc: "Proyek pengembangan Bot Telegram untuk mengelola laporan harian. Bot ini dirancang untuk memudahkan pengguna dalam mengirim, menerima, dan mengelola laporan harian secara efisien melalui platform Telegram dengan integrasi Python.",
        proj3_title: "Website Pengarsipan Dokumen",
        proj3_desc: "Proyek pengembangan website untuk pengarsipan data menggunakan Python dan framework Flask. Website ini dirancang untuk memudahkan pengelolaan, penyimpanan, dan pencarian arsip digital secara efisien.",
        contact_badge: "Kontak",
        contact_title: "Hubungi Saya",
        contact_loc: "Lokasi",
        contact_email: "Email",
        footer_rights: "© 2026 Bima Sakti. All rights reserved.",
        tools_opt_all: "Semua Kategori",
        tools_opt_analytics: "Data Analytics",
        tools_opt_database: "Database",
        tools_opt_programming: "Programming",
        tools_opt_web: "Web Development"
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_experience: "Experience",
        nav_works: "Projects",
        nav_contact: "Contact",
        hero_btn_project: "Projects",
        hero_btn_contact: "Contact Me",
        hero_degree: "Information Systems Graduate <span class='mx-1.5 opacity-40'>•</span> Tadulako University (Class of 2026)",
        hero_scroll: "Scroll down",
        about_intro: "Intro",
        about_title: "About Me",
        about_desc1: "Information Systems graduate with proven interest and competencies in Data Analytics, Web Developer, and information technology development. Experienced in data processing, data analysis, dashboard visualization, and data storytelling through experience as a Junior Data Scientist. Additionally experienced in managing operational data, customer service monitoring, and developing Telegram Chatbots to automate daily reporting processes.",
        about_desc2: "Equipped with strong analytical thinking skills and highly adaptive to emerging technological trends. Supported by effective communication, cross-functional teamwork, and a continuous desire to learn and expand professional competencies.",
        about_tools: "Tools",
        exp_badge: "My Journey",
        exp_title: "Experience",
        exp_job1_role: "Junior Data Scientist",
        exp_job1_desc: "Handled data processing, exploratory analysis, interactive dashboard visualization, and data storytelling, supporting enterprise project needs as a Junior Data Scientist.",
        exp_job2_role: "Internship",
        exp_job2_desc: "Assisted in operational data entry and management, tracked customer service outage tickets, and actively contributed to building an integrated Telegram Chatbot to automate daily technician achievement reporting.",
        exp_view_detail: "View Details",
        proj_badge: "Projects",
        proj_title: "several projects",
        proj1_title: "Indonesia Wildfire Visualization (Karhutla)",
        proj1_desc: "Data visualization project analyzing forest and land fire (Karhutla) incidents across Indonesia using Microsoft Power BI. The dashboard presents burned area hectares per province, annual trends, and spatial distribution to uncover wildfire patterns.",
        proj2_title: "Telegram Reporting Bot",
        proj2_desc: "Telegram bot development project designed to streamline daily operational logs. Enables technicians to submit, receive, and aggregate daily achievements seamlessly through Python integration.",
        proj3_title: "Digital Document Archive Website",
        proj3_desc: "Web application project for digital record archiving built with Python and Flask. Designed to streamline digital storage, indexing, and rapid document retrieval.",
        contact_badge: "Contact",
        contact_title: "Contact Me",
        contact_loc: "Location",
        contact_email: "Email",
        footer_rights: "© 2026 Bima Sakti. All rights reserved.",
        tools_opt_all: "All Categories",
        tools_opt_analytics: "Data Analytics",
        tools_opt_database: "Database",
        tools_opt_programming: "Programming",
        tools_opt_web: "Web Development"
    }
};

const categoryLabels = {
    id: {
        all: "Semua Kategori (All)",
        analytics: "Data Analytics",
        database: "Database",
        programming: "Programming",
        web: "Web Development"
    },
    en: {
        all: "All Categories",
        analytics: "Data Analytics",
        database: "Database",
        programming: "Programming",
        web: "Web Development"
    }
};

let currentToolCategory = 'all';

function updateCategoryLabel() {
    const selectedTextEl = document.getElementById('selected-category-text');
    if (selectedTextEl && categoryLabels[currentLang]) {
        selectedTextEl.textContent = categoryLabels[currentLang][currentToolCategory] || categoryLabels[currentLang]['all'];
    }
}

// 2. Deteksi Otomatis Bahasa
let currentLang = localStorage.getItem('portfolio_lang');
if (!currentLang) {
    const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    currentLang = browserLang.startsWith('en') ? 'en' : 'id';
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);

    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.innerHTML = dict[key];
        }
    });

    updateLangUI();
    updateTypingRoles();
    updateCategoryLabel();
}

function updateLangUI() {
    const label = document.getElementById('lang-label');
    const mobileLabel = document.getElementById('mobile-lang-label');
    if (label) label.textContent = currentLang.toUpperCase();
    if (mobileLabel) mobileLabel.textContent = currentLang.toUpperCase();
}

// 3. Memuat Template Fetc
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

// template header
loadTemplate('template/header.html', 'header-placeholder').then(() => {
    // Menu mobile
    const btnMenu = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btnMenu && menu) {
        btnMenu.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    // Tombol ganti bahasa desktop & mobile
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

// Template konten
loadTemplate('template/experience.html', 'experience-placeholder');
loadTemplate('template/project.html', 'project-placeholder');
loadTemplate('template/contact.html', 'contact-placeholder');
loadTemplate('template/footer.html', 'footer-placeholder');

// Terapkan bahasa awal saat DOM sia
document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('dark');
    applyLanguage(currentLang);
});

// 4. Efek Dinamis
let roles = [
    "Data Analyst",
    "Data Visualizer",
    "Junior Project Manager",
    "Bot Telegram Developer"
];

function updateTypingRoles() {
    if (currentLang === 'en') {
        roles = [
            "Data Analyst",
            "Data Visualizer",
            "Junior Project Manager",
            "Telegram Bot Developer"
        ];
    } else {
        roles = [
            "Data Analyst",
            "Data Visualizer",
            "Junior Project Manager",
            "Bot Telegram Developer"
        ];
    }
}

(function initTyping() {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;
    const targetElement = document.getElementById("typed-role");

    function typeEffect() {
        if (!targetElement) return;
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            targetElement.textContent = currentRole.substring(0, charIndex - 1) + "|";
            charIndex--;
        } else {
            targetElement.textContent = currentRole.substring(0, charIndex + 1) + "|";
            charIndex++;
        }

        let typingSpeed = isDeleting ? 45 : 90;

        if (!isDeleting && charIndex === currentRole.length) {
            targetElement.textContent = currentRole;
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 350;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    setTimeout(typeEffect, 1000);
})();

// 5. Efek Scroll Navbar & Scroll Indicator
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (header) {
        if (window.scrollY > 40) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    }

    const scrollIndicator = document.getElementById('scroll-indicator');
    if (scrollIndicator) {
        if (window.scrollY > 50) {
            scrollIndicator.classList.add('opacity-0', 'pointer-events-none');
        } else {
            scrollIndicator.classList.remove('opacity-0', 'pointer-events-none');
        }
    }
});

// 6. Filter Kategori Tools & Dropdown Logic
function filterTools(category) {
    currentToolCategory = category;
    updateCategoryLabel();

    const badges = document.querySelectorAll('.tool-badge');
    badges.forEach(badge => {
        const badgeCat = badge.getAttribute('data-category');
        if (category === 'all' || badgeCat === category) {
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    });

    // Update styling opsi aktif di dalam dropdown menu
    document.querySelectorAll('.tool-filter-option').forEach(opt => {
        if (opt.getAttribute('data-category') === category) {
            opt.classList.add('bg-blue-600/20', 'border-blue-500/40', 'text-white');
            opt.classList.remove('border-transparent', 'text-slate-300');
        } else {
            opt.classList.remove('bg-blue-600/20', 'border-blue-500/40', 'text-white');
            opt.classList.add('border-transparent', 'text-slate-300');
        }
    });
}

function initToolsDropdown() {
    const dropdownBtn = document.getElementById('tools-dropdown-btn');
    const dropdownMenu = document.getElementById('tools-dropdown-menu');
    const dropdownArrow = document.getElementById('tools-dropdown-arrow');
    const options = document.querySelectorAll('.tool-filter-option');

    if (!dropdownBtn || !dropdownMenu) return;

    dropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = dropdownMenu.classList.contains('hidden');
        if (isHidden) {
            dropdownMenu.classList.remove('hidden');
            if (dropdownArrow) dropdownArrow.classList.add('rotate-180');
        } else {
            dropdownMenu.classList.add('hidden');
            if (dropdownArrow) dropdownArrow.classList.remove('rotate-180');
        }
    });

    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.stopPropagation();
            const cat = opt.getAttribute('data-category') || 'all';
            filterTools(cat);
            dropdownMenu.classList.add('hidden');
            if (dropdownArrow) dropdownArrow.classList.remove('rotate-180');
        });
    });

    document.addEventListener('click', (e) => {
        const container = document.getElementById('tools-dropdown-container');
        if (container && !container.contains(e.target)) {
            dropdownMenu.classList.add('hidden');
            if (dropdownArrow) dropdownArrow.classList.remove('rotate-180');
        }
    });

    // Default ke 'all' saat pertama kali dimuat
    filterTools('all');
}

// Inisialisasi dropdown saat halaman siap
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToolsDropdown);
} else {
    initToolsDropdown();
}


// 6. Filter Kategori Tools (Tombol Tools Geser ke Samping)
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

    // Update warna tombol kategori yang sedang aktif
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

    // Saat tombol "Tools" ditekan, buka/tutup pilihan kategori ke samping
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

    // Saat salah satu tombol kategori ditekan
    options.forEach(opt => {
        opt.addEventListener('click', () => {
            const cat = opt.getAttribute('data-category') || 'all';
            filterTools(cat);
        });
    });

    // Default tampilkan semua tools saat awal dimuat
    filterTools('all');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToolsFilterBar);
} else {
    initToolsFilterBar();
}
