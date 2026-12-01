// Efek Dinamis Typing Role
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

// Tombol Ke Beranda
function initScrollEffects() {
    const header = document.getElementById('main-header');
    const scrollIndicator = document.getElementById('scroll-indicator');
    const homeBtn = document.getElementById('btn-to-home');

    function handleScroll() {
        const scrollPos = window.scrollY || document.documentElement.scrollTop || 0;

        // Efek background header saat di-scroll
        if (header) {
            if (scrollPos > 40) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        }

        //Tukar tampilan
        if (scrollPos > 50) {
            // Sembunyikan tombol "Scroll ke bawah"
            if (scrollIndicator) {
                scrollIndicator.classList.add('opacity-0', 'pointer-events-none');
            }
            // Munculkan tombol
            if (homeBtn) {
                homeBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
                homeBtn.classList.add('opacity-100', 'translate-y-0');
            }
        } else {
            // Munculkan kembali tombol "Scroll ke bawah"
            if (scrollIndicator) {
                scrollIndicator.classList.remove('opacity-0', 'pointer-events-none');
            }
            // Sembunyikan tombol
            if (homeBtn) {
                homeBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
                homeBtn.classList.remove('opacity-100', 'translate-y-0');
            }
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollEffects);
} else {
    initScrollEffects();
}

// Navigasi Scroll Tanpa Menambahkan Hash di URL
function initCleanAnchorScroll() {
    document.addEventListener('click', (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;

        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth' });

            // Menutup menu mobile otomatis jika diklik dari layar HP
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }

            // Bersihkan hash di URL
            if (window.location.hash) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCleanAnchorScroll);
} else {
    initCleanAnchorScroll();
}

// Filter Pengalaman
document.addEventListener("click", function (e) {
    const btn = e.target.closest(".exp-filter-btn");
    if (!btn) return;

    const selectedCategory = btn.getAttribute("data-filter");
    const allButtons = document.querySelectorAll(".exp-filter-btn");
    const allCards = document.querySelectorAll(".exp-card");

    allButtons.forEach((button) => {
        if (button === btn) {
            button.classList.remove("bg-white", "text-slate-600", "border", "border-slate-200", "hover:border-blue-300", "hover:text-blue-600");
            button.classList.add("bg-blue-600", "text-white", "shadow-sm");
        } else {
            button.classList.remove("bg-blue-600", "text-white", "shadow-sm");
            button.classList.add("bg-white", "text-slate-600", "border", "border-slate-200", "hover:border-blue-300", "hover:text-blue-600");
        }
    });

    allCards.forEach((card) => {
        if (card.getAttribute("data-category") === selectedCategory) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });
});

// Toggle Card Detail Matakuliah Praktikum
document.addEventListener("click", function (e) {
    const toggleBtn = e.target.closest("#btn-toggle-matkul");
    if (!toggleBtn) return;

    const detailCard = document.getElementById("card-detail-matkul");
    const toggleIcon = document.getElementById("icon-toggle-matkul");

    if (detailCard) {
        detailCard.classList.toggle("hidden");
    }
    if (toggleIcon) {
        toggleIcon.classList.toggle("rotate-180");
    }
});
