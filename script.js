// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Mady website initialized!');
    
    // Initialize all features
    initializeDarkMode();
    initializeBackToTop();
    updateActiveNav();
    initializeMobileOptimizations(); // Mobile optimizations
});

// ===== MOBILE OPTIMIZATIONS =====
function initializeMobileOptimizations() {
    // Add active state feedback for touch
    document.addEventListener('touchstart', function(e) {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
            e.target.closest('button, a')?.classList.add('touch-active');
        }
    }, false);

    document.addEventListener('touchend', function(e) {
        document.querySelectorAll('.touch-active').forEach(el => el.classList.remove('touch-active'));
    }, false);

    // Handle viewport changes
    window.addEventListener('orientationchange', function() {
        // Recalculate on orientation change
        updateMobileLayout();
    });

    updateMobileLayout();
}

function updateMobileLayout() {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1024;
    
    if (isMobile) {
        document.documentElement.style.fontSize = '15px';
    } else if (isTablet) {
        document.documentElement.style.fontSize = '16px';
    } else {
        document.documentElement.style.fontSize = '16px';
    }
}

// ===== MOBILE MENU TOGGLE =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        if (!mobileMenu) return;

        const isHidden = mobileMenu.classList.contains('hidden');
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            requestAnimationFrame(() => {
                mobileMenu.classList.add('open');
            });
        } else {
            mobileMenu.classList.remove('open');
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 300);
        }
    });
}

// Close mobile menu when a link is clicked
const mobileLinks = mobileMenu?.querySelectorAll('a');
mobileLinks?.forEach(link => {
    link.addEventListener('click', () => {
        if (!mobileMenu) return;
        mobileMenu.classList.remove('open');
        setTimeout(() => {
            mobileMenu.classList.add('hidden');
        }, 300);
    });
});

// ===== UPDATE ACTIVE NAV LINK =====
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===== DARK MODE TOGGLE =====
function initializeDarkMode() {
    setTimeout(() => {
        let darkModeToggle = document.getElementById('darkModeToggle');
        
        if (!darkModeToggle) {
            darkModeToggle = document.createElement('button');
            darkModeToggle.id = 'darkModeToggle';
            darkModeToggle.innerHTML = '🌙';
            darkModeToggle.title = 'Chế độ tối';
            darkModeToggle.style.cssText = `
                position: fixed;
                top: 70px;
                right: 20px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #3b82f6, #6366f1);
                border: none;
                border-radius: 50%;
                color: white;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 24px;
                transition: all 0.3s ease;
                box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
                z-index: 999;
            `;
            document.body.appendChild(darkModeToggle);
        }
        
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            darkModeToggle.innerHTML = '☀️';
        }
        
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const isEnabled = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isEnabled);
            darkModeToggle.innerHTML = isEnabled ? '☀️' : '🌙';
        });
    }, 100);
}

// ===== BACK TO TOP BUTTON =====
function initializeBackToTop() {
    setTimeout(() => {
        let backToTopBtn = document.getElementById('backToTop');
        
        if (!backToTopBtn) {
            backToTopBtn = document.createElement('button');
            backToTopBtn.id = 'backToTop';
            backToTopBtn.innerHTML = '↑';
            backToTopBtn.title = 'Quay lại đầu trang';
            backToTopBtn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #3b82f6, #6366f1);
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 24px;
                z-index: 999;
            `;
            document.body.appendChild(backToTopBtn);
        }
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.visibility = 'visible';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.visibility = 'hidden';
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }, 100);
}

// ===== SCROLL PROGRESS BAR =====
window.addEventListener('load', function() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scrollProgress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #3b82f6, #6366f1, #ec4899);
        width: 0%;
        transition: width 0.1s ease;
        z-index: 1000;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
});

console.log('✅ Script loaded successfully!');

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        console.log('Form submitted:', data);
        
        // Show success message
        contactForm.style.display = 'none';
        formMessage.classList.remove('hidden');
        
        // Reset form after 3 seconds
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            formMessage.classList.add('hidden');
        }, 3000);
    });
}

// Notification Function
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    notification.style.animation = 'slideInRight 0.3s ease-out';
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);

}

// Smooth scroll for anchor links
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

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Social Links
const socialLinks = document.querySelectorAll('footer a[href="#"]');
socialLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('🚀 Tính năng này sẽ được cập nhật sớm!');
    });
});

// Dynamic year in footer
const footerYear = document.querySelectorAll('footer p');
footerYear.forEach(para => {
    const currentYear = new Date().getFullYear();
    para.textContent = para.textContent.replace(/\d{4}/, currentYear);
});

// Welcome message
window.addEventListener('load', () => {
    console.log('✅ Mady website loaded successfully!');
    console.log('🎴 Welcome to Mady - Card Collection 3D!');
});

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.getElementById('backToTop') || createBackToTopButton();

function createBackToTopButton() {
    const btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.innerHTML = '↑';
    btn.title = 'Quay lại đầu trang';
    document.body.appendChild(btn);
    return btn;
}

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== SCROLL PROGRESS BAR =====
const progressBar = document.getElementById('scrollProgress') || createProgressBar();

function createProgressBar() {
    const bar = document.createElement('div');
    bar.id = 'scrollProgress';
    document.body.appendChild(bar);
    return bar;
}

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
});

// ===== DARK MODE TOGGLE =====
const darkModeToggle = document.getElementById('darkModeToggle') || createDarkModeToggle();

function createDarkModeToggle() {
    const btn = document.createElement('button');
    btn.id = 'darkModeToggle';
    btn.innerHTML = '🌙';
    btn.title = 'Chế độ tối';
    document.body.appendChild(btn);
    return btn;
}

const isDarkMode = localStorage.getItem('darkMode') === 'true';
if (isDarkMode) {
    document.body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '☀️';
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isEnabled = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isEnabled);
    darkModeToggle.innerHTML = isEnabled ? '☀️' : '🌙';
});

// ===== ANIMATED COUNTERS =====
function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const increment = target / 30;
    let current = 0;
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 50);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach(counter => {
                if (!counter.dataset.animated) {
                    animateCounter(counter);
                    counter.dataset.animated = 'true';
                }
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('section').forEach(section => {
    counterObserver.observe(section);
});

// ===== STICKY HEADER ON SCROLL =====
let lastScrollTop = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.classList.add('sticky-scroll');
    } else {
        navbar.classList.remove('sticky-scroll');
    }
    
    lastScrollTop = scrollTop;
});

// ===== PRODUCT COUNTER =====
function updateProductCount() {
    const productCards = document.querySelectorAll('.bg-white.rounded-lg');
    const productCount = productCards.length;
    
    let counterElement = document.querySelector('.product-count');
    if (!counterElement && document.querySelector('.grid')) {
        counterElement = document.createElement('p');
        counterElement.className = 'product-count text-gray-600 mb-4 font-semibold';
        const gridParent = document.querySelector('.grid').parentElement;
        gridParent.insertBefore(counterElement, document.querySelector('.grid'));
    }
    
    if (counterElement) {
        counterElement.textContent = `📦 Hiển thị ${productCount} sản phẩm`;
    }
}

document.addEventListener('DOMContentLoaded', updateProductCount);

console.log('✅ Mady website loaded with advanced features!');
