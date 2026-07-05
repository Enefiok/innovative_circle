// Wrap everything in DOMContentLoaded so it never runs before
// the hamburger / nav-links / overlay elements exist in the DOM.
document.addEventListener('DOMContentLoaded', () => {

    // --- COURSES SECTION ANIMATION ---
    const section = document.querySelector('.courses-section');
    const cards = document.querySelectorAll('.course-card');

    if (section && cards.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animate-in');
                        }, 300 + index * 250);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.1
        });

        observer.observe(section);
    }


    // --- MOBILE HAMBURGER MENU ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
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

});

console.log("SCRIPT VERSION 2 IS LOADED");