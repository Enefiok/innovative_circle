// Dummy Database
const studentDatabase = {
    "IC-7782": { name: "Alice Johnson", course: "Data Science Pro", date: "2026-05-15" },
    "IC-9921": { name: "David Chen", course: "Fullstack React", date: "2026-06-10" },
    "IC-4450": { name: "Sarah Williams", course: "UI/UX Masterclass", date: "2026-06-17" }
};

function applyForCertification() {
    alert("This feature is not currently available. Coming soon!");
}

function verifyCertificate() {
    const input = document.getElementById('cert-input').value.trim();
    const display = document.getElementById('result-display');

    // Clear previous results
    display.innerHTML = "";

    if (studentDatabase[input]) {
        const data = studentDatabase[input];

        // This structure uses the .result-row class from your updated CSS
        display.innerHTML = `
            <div class="result-card">
                <div class="result-row">
                    <span>Student Name:</span> <span>${data.name}</span>
                </div>
                <div class="result-row">
                    <span>Course:</span> <span>${data.course}</span>
                </div>
                <div class="result-row">
                    <span>Issue Date:</span> <span>${data.date}</span>
                </div>
            </div>
        `;
    } else if (input === "") {
        display.innerHTML = `<p style="color: #ffcc00; text-align: center; margin-top: 20px;">Please enter a Certificate ID.</p>`;
    } else {
        display.innerHTML = `<p style="color: #ff4d4d; text-align: center; margin-top: 20px;">Certificate ID not found.</p>`;
    }
}

/* ─── MOBILE HAMBURGER MENU ─────────────────────────────
   Added so this page matches the nav behavior on the rest of
   the site. Runs independently of the certificate logic above,
   so a missing element here can't break verify/apply. */
(function () {
    const hamburger = document.getElementById('hamburger');
    const navLinks   = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    if (!hamburger || !navLinks || !navOverlay) {
        console.warn('Hamburger menu: missing element(s).', {
            hamburger: !!hamburger,
            navLinks: !!navLinks,
            navOverlay: !!navOverlay
        });
        return;
    }

    function openMenu() {
        navLinks.classList.add('open');
        hamburger.classList.add('active');
        navOverlay.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        navOverlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navLinks.classList.contains('open');
        isOpen ? closeMenu() : openMenu();
    });

    // Close menu when a link is tapped
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when tapping the dark overlay
    navOverlay.addEventListener('click', closeMenu);

    // Close menu automatically if window is resized back to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });
})();