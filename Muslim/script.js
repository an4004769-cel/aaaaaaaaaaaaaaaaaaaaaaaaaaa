// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const bookingForm = document.getElementById('bookingForm');
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');
const langToggle = document.getElementById('langToggle');

// ===== Language State =====
let currentLang = 'ar'; // Default is Arabic

// ===== Language Toggle =====
langToggle.addEventListener('click', () => {
    if (currentLang === 'ar') {
        switchLanguage('en');
    } else {
        switchLanguage('ar');
    }
});

function switchLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;

    if (lang === 'en') {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        langToggle.querySelector('.lang-text').textContent = 'عربي';
    } else {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        langToggle.querySelector('.lang-text').textContent = 'EN';
    }

    // Update all elements with data-ar / data-en attributes
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            // For elements like options inside select
            if (el.tagName === 'OPTION') {
                el.textContent = text;
            } else {
                el.textContent = text;
            }
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder-ar][data-placeholder-en]').forEach(el => {
        const placeholder = el.getAttribute(`data-placeholder-${lang}`);
        if (placeholder) {
            el.setAttribute('placeholder', placeholder);
        }
    });

    // Animate the toggle button
    langToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
        langToggle.style.transform = '';
    }, 150);
}

// ===== Navbar Scroll Effect =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// ===== Mobile Menu Toggle =====
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== Scroll Animations (Intersection Observer) =====
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Animate stats if visible
            if (entry.target.querySelector('.stat-number')) {
                animateStats(entry.target);
            }

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ===== Animate Stats Counter =====
function animateStats(container) {
    const numbers = container.querySelectorAll('.stat-number');
    numbers.forEach(num => {
        const target = parseInt(num.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                num.textContent = target;
                clearInterval(counter);
            } else {
                num.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// ===== Form Submission =====
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    const data = {};
    const inputs = bookingForm.querySelectorAll('input, select, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (input.required && !input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--accent-red)';
            setTimeout(() => {
                input.style.borderColor = '';
            }, 2000);
        } else {
            data[input.id] = input.value;
        }
    });

    if (!isValid) return;

    // Show success modal
    successModal.classList.add('active');

    // Reset form
    bookingForm.reset();

    // Log data (can be connected to backend later)
    console.log('Booking submitted:', data);
});

// ===== Close Modal =====
closeModal.addEventListener('click', () => {
    successModal.classList.remove('active');
});

successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.classList.remove('active');
    }
});

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = navbar.offsetHeight;
            const targetPos = target.offsetTop - offset;
            window.scrollTo({
                top: targetPos,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Parallax Effect on Hero =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        if (scrolled < heroHeight) {
            const content = hero.querySelector('.hero-content');
            if (content) {
                content.style.transform = `translateY(${scrolled * 0.15}px)`;
                content.style.opacity = 1 - (scrolled / heroHeight) * 1.2;
            }
        }
    }
});

// ===== Staggered animation for gallery cards =====
const newsCards = document.querySelectorAll('.news-card');
newsCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});
