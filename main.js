// ========================================
// BarberFlow - Main JavaScript
// ========================================

// Global variables
const BarberFlow = {
    version: '1.0.0',
    apiUrl: 'https://api.barberflow.com'
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initAnimations();
    initScrollReveal();
    initSmoothScroll();
});

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Initialize animations
function initAnimations() {
    // Hero animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroContent.style.transition = 'all 0.8s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
    
    // Hero visual
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.style.opacity = '0';
        heroVisual.style.transform = 'translateX(50px)';
        
        setTimeout(() => {
            heroVisual.style.transition = 'all 1s ease 0.5s';
            heroVisual.style.opacity = '1';
            heroVisual.style.transform = 'translateX(0)';
        }, 100);
    }
}

// Scroll reveal
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.85;
        
        reveals.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                setTimeout(() => {
                    element.classList.add('active');
                }, index * 100);
            }
        });
    }
    
    window.addEventListener('scroll', checkReveal);
    checkReveal();
}

// Smooth scroll
function initSmoothScroll() {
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
}

// Toggle billing (pricing)
function toggleBilling() {
    const toggle = document.querySelector('.toggle-switch');
    const proPrice = document.getElementById('proPrice');
    const businessPrice = document.getElementById('businessPrice');
    
    if (toggle && proPrice && businessPrice) {
        toggle.classList.toggle('active');
        
        if (toggle.classList.contains('active')) {
            // Annual prices
            proPrice.textContent = '23';
            businessPrice.textContent = '63';
        } else {
            // Monthly prices
            proPrice.textContent = '29';
            businessPrice.textContent = '79';
        }
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// FAQ accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Close all
                faqItems.forEach(i => i.classList.remove('active'));
                
                // Toggle current
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

// Initialize demo tabs
function initDemoTabs() {
    const tabs = document.querySelectorAll('.demo-tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active from all
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active to current
            this.classList.add('active');
            
            // Update demo content (in a real app, this would load different content)
            const demoType = this.getAttribute('data-demo');
            updateDemoContent(demoType);
        });
    });
}

// Update demo content
function updateDemoContent(type) {
    const demoProfile = document.querySelector('.demo-profile');
    const demoLinks = document.querySelector('.demo-links');
    
    if (!demoProfile || !demoLinks) return;
    
    const profiles = {
        'influencer': {
            name: 'João Creator',
            bio: '🎬 Criador de conteúdo',
            image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
        },
        'business': {
            name: 'Empresa XYZ',
            bio: '🏢 Serviços profissionais',
            image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&crop=face'
        },
        'creator': {
            name: 'Maria Arts',
            bio: '🎨 Artista digital',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
        },
        'store': {
            name: 'Loja Online',
            bio: '🛍️ Sua loja virtual',
            image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=100&h=100&fit=crop&crop=face'
        }
    };
    
    const profile = profiles[type];
    if (profile) {
        demoProfile.querySelector('img').src = profile.image;
        demoProfile.querySelector('h4').textContent = profile.name;
        demoProfile.querySelector('p').textContent = profile.bio;
    }
}

// Notification system
function showNotification(title, message, type = 'info') {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    const colors = {
        success: '#00d26a',
        error: '#ef4444',
        warning: '#ffc107',
        info: '#d4a574'
    };
    
    Swal.fire({
        icon: type,
        title: title,
        text: message,
        confirmButtonColor: colors[type] || colors.info
    });
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(new Date(date));
}

// Format time
function formatTime(time) {
    return time;
}

// Storage helpers
const Storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : defaultValue;
        } catch (e) {
            console.error('Storage error:', e);
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    }
};

// Export for use in other scripts
window.BarberFlow = BarberFlow;
window.showNotification = showNotification;
window.formatDate = formatDate;
window.formatTime = formatTime;
window.Storage = Storage;
