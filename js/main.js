// 1. Memuat Header, Experience & Footer dari folder template/
fetch('template/header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('header-placeholder').innerHTML = data;

        // Pasang event listener menu mobile SETELAH header selesai dimuat
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        if (btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
            });
        }
    })
    .catch(err => console.error('Gagal memuat header:', err));

fetch('template/experience.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('experience-placeholder').innerHTML = data;
    })
    .catch(err => console.error('Gagal memuat experience:', err));

fetch('template/project.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('project-placeholder').innerHTML = data;
    })
    .catch(err => console.error('Gagal memuat project:', err));

fetch('template/contact.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('contact-placeholder').innerHTML = data;
    })
    .catch(err => console.error('Gagal memuat contact:', err));

fetch('template/footer.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('footer-placeholder').innerHTML = data;
    })
    .catch(err => console.error('Gagal memuat footer:', err));

// 2. Efek Typing Dinamis
(function() {
    const roles = [
        "Data Analyst",
        "Data Visualizer",
        "Junior Project Manager",
        "Bot Telegram Developer"
    ];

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

        let typingSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            targetElement.textContent = currentRole;
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 400;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    setTimeout(typeEffect, 1000);
})();

// 3. Sembunyikan indikator "Scroll ke bawah" saat halaman digulir
window.addEventListener('scroll', () => {
    const scrollIndicator = document.getElementById('scroll-indicator');
    if (!scrollIndicator) return;

    if (window.scrollY > 50) {
        scrollIndicator.classList.add('opacity-0', 'pointer-events-none');
    } else {
        scrollIndicator.classList.remove('opacity-0', 'pointer-events-none');
    }
});