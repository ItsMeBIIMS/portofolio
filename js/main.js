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

// Efek Scroll Navbar, Scroll Indicator & Back to Top
function initScrollEffects() {
    const header = document.getElementById('main-header');
    const scrollIndicator = document.getElementById('scroll-indicator');
    const backToTopBtn = document.getElementById('back-to-top');

    function onScroll() {
        const scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

        if (header) {
            if (scrollPos > 40) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        }

        if (scrollIndicator) {
            if (scrollPos > 50) {
                scrollIndicator.classList.add('opacity-0', 'pointer-events-none');
            } else {
                scrollIndicator.classList.remove('opacity-0', 'pointer-events-none');
            }
        }

        if (backToTopBtn) {
            if (scrollPos > 300) {
                backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
                backToTopBtn.classList.add('opacity-100', 'translate-y-0');
            } else {
                backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
                backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
            }
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollEffects);
} else {
    initScrollEffects();
}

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
