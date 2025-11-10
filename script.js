// ========================
// Mobile Navigation
// ========================
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Show menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Hide menu on link click
const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ========================
// Custom Cursor
// ========================
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
cursor.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
        <path d="M 6 4 
                 C 6 4 6 4 6 4
                 L 6 22 
                 C 6 23 6.5 23.5 7 23
                 L 12 18
                 C 13 17 13.5 17.5 14 17.5
                 L 19 17.5
                 C 20 17.5 19.5 17 19 16.5
                 L 6 4 Z" 
              fill="#1c69d4" 
              stroke="#ffffff" 
              stroke-width="1.5"
              stroke-linejoin="round"
              stroke-linecap="round"/>
    </svg>
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .btn, .service-card, .advantage-card, .location-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

// ========================
// Theme Toggle
// ========================
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

// Theme toggle function
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Add animation class
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Keyboard shortcut for theme toggle (Ctrl/Cmd + Shift + D)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        toggleTheme();
    }
});

// ========================
// Header Scroll Effect
// ========================
const header = document.getElementById('header');

function scrollHeader() {
    if (window.scrollY >= 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', scrollHeader);

// ========================
// Active Navigation Link
// ========================
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ========================
// Smooth Scroll
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================
// Scroll to Top Button
// ========================
const scrollTop = document.getElementById('scroll-top');

function showScrollTop() {
    if (window.scrollY >= 500) {
        scrollTop.classList.add('show');
    } else {
        scrollTop.classList.remove('show');
    }
}

window.addEventListener('scroll', showScrollTop);

if (scrollTop) {
    scrollTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================
// Form Handling
// ========================
const STORAGE_KEY = 'garageRacerRequests';

function saveRequestToStorage(requestData) {
    // Get existing requests
    const requests = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    
    // Create new request
    const newRequest = {
        id: Date.now(),
        name: requestData.name,
        phone: requestData.phone,
        email: requestData.email || '',
        service: requestData.service || '',
        message: requestData.message || '',
        date: new Date().toISOString(),
        status: 'new'
    };
    
    // Add to beginning of array
    requests.unshift(newRequest);
    
    // Save back to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        
        // Save to localStorage
        saveRequestToStorage(data);
        
        // Show success message
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            Відправлено!
        `;
        submitButton.disabled = true;
        
        // Reset form after delay
        setTimeout(() => {
            contactForm.reset();
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // Alert user (in production, replace with a modal or toast notification)
            alert('Дякуємо за ваш запит! Ми зв\'яжемося з вами найближчим часом.');
        }, 2000);
    });
}

// ========================
// Phone Input Formatting
// ========================
const phoneInput = document.getElementById('phone');

if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (!value.startsWith('38')) {
                value = '38' + value;
            }
            
            let formatted = '+38';
            if (value.length > 2) {
                formatted += ' (' + value.substring(2, 5);
            }
            if (value.length > 5) {
                formatted += ') ' + value.substring(5, 8);
            }
            if (value.length > 8) {
                formatted += '-' + value.substring(8, 10);
            }
            if (value.length > 10) {
                formatted += '-' + value.substring(10, 12);
            }
            
            e.target.value = formatted;
        }
    });
}

// ========================
// Intersection Observer for Animations (Disabled - immediate load)
// ========================
// Animation disabled for instant loading
// All elements are visible by default

// ========================
// BMW Logo Advanced Animations
// ========================
const bmwLogo = document.querySelector('.hero__bmw-logo');
const logoQuadrants = document.querySelectorAll('.logo-quadrant');

if (bmwLogo) {
    // 3D tilt effect on mouse move
    bmwLogo.addEventListener('mousemove', (e) => {
        const rect = bmwLogo.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        bmwLogo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    bmwLogo.addEventListener('mouseleave', () => {
        bmwLogo.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
    
    // Quadrant hover effects
    logoQuadrants.forEach((quadrant, index) => {
        quadrant.addEventListener('mouseenter', () => {
            quadrant.style.filter = 'brightness(1.3) drop-shadow(0 0 10px rgba(28, 105, 212, 0.8))';
        });
        
        quadrant.addEventListener('mouseleave', () => {
            quadrant.style.filter = 'brightness(1)';
        });
    });
}

// ========================
// Parallax Scrolling Effects
// ========================
const parallaxElements = document.querySelectorAll('.floating-card, .hero__image-wrapper');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach((el, index) => {
        const speed = 0.3 + (index * 0.1);
        const yPos = -(scrolled * speed);
        el.style.transform = `translateY(${yPos}px)`;
    });
}, { passive: true });

// ========================
// Magnetic Button Effect
// ========================
const buttons = document.querySelectorAll('.btn--primary');

buttons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.02)`;
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0) scale(1)';
    });
});

// ========================
// Text Gradient Animation
// ========================
const gradientTexts = document.querySelectorAll('.gradient-text');

gradientTexts.forEach(text => {
    text.style.backgroundSize = '200% 200%';
    text.style.animation = 'gradientShift 3s ease infinite';
});

// Add gradient animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes gradientShift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
    }
`;
document.head.appendChild(style);

// ========================
// Card Tilt Effect
// ========================
const tiltCards = document.querySelectorAll('.service-card, .advantage-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ========================
// Scroll Progress Indicator
// ========================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #1c69d4, #00d4ff);
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrollPercent + '%';
});

// ========================
// Cursor Trail Effect (Optional - can be disabled)
// ========================
let cursorTrail = [];
const maxTrailLength = 10;

document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: radial-gradient(circle, rgba(28, 105, 212, 0.6), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        transform: translate(-50%, -50%);
        animation: trailFade 0.8s ease-out forwards;
    `;
    
    document.body.appendChild(trail);
    cursorTrail.push(trail);
    
    if (cursorTrail.length > maxTrailLength) {
        const oldest = cursorTrail.shift();
        oldest.remove();
    }
});

// Add trail animation
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trailFade {
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
        }
    }
`;
document.head.appendChild(trailStyle);

// ========================
// Stats Counter Animation
// ========================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const targetValue = parseInt(statNumber.textContent);
            
            // Only animate if it's a number
            if (!isNaN(targetValue)) {
                animateCounter(statNumber, targetValue);
                statObserver.unobserve(entry.target);
            }
        }
    });
}, { threshold: 0.5 });

const stats = document.querySelectorAll('.stat-item');
stats.forEach(stat => statObserver.observe(stat));

// ========================
// Parallax Effect for Hero
// ========================
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const heroVisual = document.querySelector('.hero__visual');
    
    if (heroVisual && scrollTop < window.innerHeight) {
        const offset = scrollTop * 0.3;
        heroVisual.style.transform = `translateY(${offset}px)`;
    }
    
    lastScrollTop = scrollTop;
}, { passive: true });

// ========================
// Floating Cards Animation Enhancement
// ========================
const floatingCards = document.querySelectorAll('.floating-card');

floatingCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.5}s`;
    
    // Add random rotation on hover
    card.addEventListener('mouseenter', () => {
        const rotation = Math.random() * 10 - 5;
        card.style.transform = `translateY(-20px) rotate(${rotation}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// ========================
// Service Cards Hover Effect
// ========================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ========================
// Lazy Loading for Performance
// ========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ========================
// BMW Logo Animation
// ========================
const bmwLogoElement = document.querySelector('.hero__bmw-logo');

if (bmwLogoElement) {
    let rotation = 0;
    
    function rotateLogo() {
        rotation += 0.5;
        bmwLogoElement.style.transform = `rotate(${rotation}deg)`;
        requestAnimationFrame(rotateLogo);
    }
    
    // Subtle rotation animation
    // rotateLogo();
}

// ========================
// Performance Monitoring
// ========================
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
    });
}

// ========================
// Error Handling
// ========================
window.addEventListener('error', (e) => {
    console.error('Error occurred:', e.error);
});

// ========================
// Initialize on DOM Content Loaded
// ========================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Garage Racer BMW Service - Website Loaded Successfully');
    console.log(`Current theme: ${htmlElement.getAttribute('data-theme')}`);
    
    // Add any initialization code here
    scrollHeader();
    scrollActive();
    showScrollTop();
});

// ========================
// Expose utility functions globally
// ========================
window.GarageRacer = {
    version: '1.0.0',
    scrollToSection: (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    },
    openBookingForm: () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
            const nameInput = document.getElementById('name');
            if (nameInput) {
                setTimeout(() => nameInput.focus(), 500);
            }
        }
    }
};
