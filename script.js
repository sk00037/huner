// ===================================
// HUNAR E-COMMERCE WEBSITE
// Professional JavaScript Implementation
// ===================================

'use strict';

// ===================================
// UTILITY FUNCTIONS
// ===================================

const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ===================================
// MOBILE MENU FUNCTIONALITY
// ===================================

class MobileMenu {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.mobileMenu = document.getElementById('mobileMenu');
        this.mobileMenuClose = document.getElementById('mobileMenuClose');
        this.mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
        this.mobileLinks = document.querySelectorAll('.mobile-nav-links a');
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        if (!this.hamburger || !this.mobileMenu) return;
        
        this.hamburger.addEventListener('click', () => this.toggle());
        
        // Close button
        if (this.mobileMenuClose) {
            this.mobileMenuClose.addEventListener('click', () => this.close());
        }
        
        // Close on overlay click
        if (this.mobileMenuOverlay) {
            this.mobileMenuOverlay.addEventListener('click', () => this.close());
        }
        
        // Close menu when clicking on a link
        this.mobileLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    }
    
    toggle() {
        this.isOpen ? this.close() : this.open();
    }
    
    open() {
        this.mobileMenu.classList.add('active');
        this.mobileMenuOverlay?.classList.add('active');
        this.hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.isOpen = true;
    }
    
    close() {
        this.mobileMenu.classList.remove('active');
        this.mobileMenuOverlay?.classList.remove('active');
        this.hamburger.classList.remove('active');
        document.body.style.overflow = '';
        this.isOpen = false;
    }
}

// ===================================
// ANNOUNCEMENT SLIDER
// ===================================

class AnnouncementSlider {
    constructor() {
        this.announcements = document.querySelectorAll('.announcement');
        this.prevBtn = document.querySelector('.prev-announcement');
        this.nextBtn = document.querySelector('.next-announcement');
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        if (!this.announcements.length) return;
        
        this.prevBtn?.addEventListener('click', () => {
            this.previous();
            this.resetAutoPlay();
        });
        
        this.nextBtn?.addEventListener('click', () => {
            this.next();
            this.resetAutoPlay();
        });
        
        this.startAutoPlay();
    }
    
    goTo(index) {
        this.announcements[this.currentIndex].classList.remove('active');
        this.currentIndex = index;
        this.announcements[this.currentIndex].classList.add('active');
    }
    
    next() {
        const nextIndex = (this.currentIndex + 1) % this.announcements.length;
        this.goTo(nextIndex);
    }
    
    previous() {
        const prevIndex = (this.currentIndex - 1 + this.announcements.length) % this.announcements.length;
        this.goTo(prevIndex);
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.next(), 4000);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
    
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// ===================================
// HERO SLIDER FUNCTIONALITY
// ===================================

class HeroSlider {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.querySelector('.prev-slide');
        this.nextBtn = document.querySelector('.next-slide');
        this.dotsContainer = document.querySelector('.hero-dots');
        this.fullscreenBtn = document.querySelector('.fullscreen-toggle');
        this.currentSlide = 0;
        this.slideInterval = null;
        this.autoPlayDelay = 6000;
        
        this.init();
    }
    
    init() {
        if (!this.slides.length) return;
        
        this.createDots();
        this.setupEventListeners();
        this.startAutoPlay();
    }
    
    createDots() {
        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('hero-dot');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            if (index === 0) dot.classList.add('active');
            
            dot.addEventListener('click', () => {
                this.goToSlide(index);
                this.resetAutoPlay();
            });
            
            this.dotsContainer.appendChild(dot);
        });
        
        this.dots = document.querySelectorAll('.hero-dot');
    }
    
    setupEventListeners() {
        this.prevBtn?.addEventListener('click', () => {
            this.previousSlide();
            this.resetAutoPlay();
        });
        
        this.nextBtn?.addEventListener('click', () => {
            this.nextSlide();
            this.resetAutoPlay();
        });
        
        // Fullscreen toggle
        this.fullscreenBtn?.addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.previousSlide();
                this.resetAutoPlay();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
                this.resetAutoPlay();
            }
        });
        
        // Pause on hover
        const sliderContainer = document.querySelector('.hero-slider');
        sliderContainer?.addEventListener('mouseenter', () => this.stopAutoPlay());
        sliderContainer?.addEventListener('mouseleave', () => this.startAutoPlay());
        
        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        sliderContainer?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        sliderContainer?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
            this.resetAutoPlay();
        }
    }
    
    goToSlide(index) {
        this.slides[this.currentSlide].classList.remove('active');
        this.dots[this.currentSlide].classList.remove('active');
        
        this.currentSlide = index;
        
        this.slides[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
    }
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(next);
    }
    
    previousSlide() {
        const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prev);
    }
    
    startAutoPlay() {
        this.slideInterval = setInterval(() => this.nextSlide(), this.autoPlayDelay);
    }
    
    stopAutoPlay() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
    
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
    
    toggleFullscreen() {
        const slider = document.querySelector('.hero-slider');
        
        if (!document.fullscreenElement) {
            slider.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// ===================================
// STICKY HEADER
// ===================================

class StickyHeader {
    constructor() {
        this.header = document.getElementById('header');
        this.lastScroll = 0;
        this.init();
    }
    
    init() {
        if (!this.header) return;
        
        window.addEventListener('scroll', throttle(() => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                this.header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
            } else {
                this.header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
            }
            
            this.lastScroll = currentScroll;
        }, 100));
    }
}

// ===================================
// SCROLL TO TOP BUTTON
// ===================================

class ScrollToTop {
    constructor() {
        this.button = document.getElementById('scrollTop');
        this.init();
    }
    
    init() {
        if (!this.button) return;
        
        window.addEventListener('scroll', throttle(() => {
            if (window.pageYOffset > 300) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        }, 100));
        
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================

class SmoothScroll {
    constructor() {
        this.init();
    }
    
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                // Skip if it's just "#"
                if (href === '#') {
                    e.preventDefault();
                    return;
                }
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    const headerHeight = document.getElementById('header')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ===================================
// CART FUNCTIONALITY
// ===================================

class ShoppingCart {
    constructor() {
        this.cartCounts = document.querySelectorAll('.cart-count');
        this.addToCartButtons = document.querySelectorAll('.btn-secondary');
        this.count = 0;
        
        this.init();
    }
    
    init() {
        this.addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                if (button.textContent.includes('Add to Cart')) {
                    this.addItem(e.target);
                }
            });
        });
    }
    
    addItem(button) {
        this.count++;
        this.updateCartCount();
        this.showNotification('Item added to cart!');
        
        // Visual feedback
        button.textContent = 'Added!';
        button.style.backgroundColor = '#28a745';
        button.style.borderColor = '#28a745';
        button.style.color = '#fff';
        
        setTimeout(() => {
            button.textContent = 'Add to Cart';
            button.style.backgroundColor = '';
            button.style.borderColor = '';
            button.style.color = '';
        }, 1500);
    }
    
    updateCartCount() {
        this.cartCounts.forEach(cartCount => {
            cartCount.textContent = this.count;
            
            // Animation
            cartCount.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 200);
        });
    }
    
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #28a745;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// ===================================
// WISHLIST FUNCTIONALITY
// ===================================

class Wishlist {
    constructor() {
        this.wishlistButtons = document.querySelectorAll('.wishlist-btn');
        this.init();
    }
    
    init() {
        this.wishlistButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleWishlist(button);
            });
        });
    }
    
    toggleWishlist(button) {
        const svg = button.querySelector('svg');
        const path = svg.querySelector('path');
        
        if (path.getAttribute('fill') === 'currentColor') {
            path.setAttribute('fill', 'none');
            button.style.color = '';
            this.showNotification('Removed from wishlist');
        } else {
            path.setAttribute('fill', 'currentColor');
            button.style.color = '#e74c3c';
            this.showNotification('Added to wishlist!');
        }
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #2c3e50;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// ===================================
// NEWSLETTER FORM
// ===================================

class Newsletter {
    constructor() {
        this.form = document.querySelector('.newsletter-form');
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = this.form.querySelector('input[type="email"]').value;
            
            if (this.validateEmail(email)) {
                this.showSuccess();
                this.form.reset();
            }
        });
    }
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    showSuccess() {
        const notification = document.createElement('div');
        notification.textContent = 'Thank you for subscribing!';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #28a745;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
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
        
        // Observe elements
        const animatedElements = document.querySelectorAll(
            '.craft-card, .category-showcase-card, .product-card, .impact-stat, .fg-craft-card'
        );
        
        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }
}

// ===================================
// SEARCH FUNCTIONALITY
// ===================================

class Search {
    constructor() {
        this.searchBtns = document.querySelectorAll('.search-btn');
        this.init();
    }
    
    init() {
        this.searchBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.showSearchModal();
            });
        });
    }
    
    showSearchModal() {
        const notification = document.createElement('div');
        notification.textContent = 'Search functionality coming soon!';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #2c3e50;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// ===================================
// HEADER & MOBILE INTERACTIONS
// ===================================

class HeaderInteractions {
    constructor() {
        this.wishlistBtns = document.querySelectorAll('.wishlist-header-btn, a[href=\"#wishlist\"]');
        this.accountBtns = document.querySelectorAll('.account-btn, a[href=\"#account\"]');
        this.init();
    }
    
    init() {
        this.wishlistBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showNotification('Wishlist page coming soon!');
            });
        });
        
        this.accountBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showNotification('Account page coming soon!');
            });
        });
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #2c3e50;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// ===================================
// ADD ANIMATIONS TO CSS
// ===================================

const addAnimationStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
};

class ProductGridController {
    constructor() {
        this.gridToggleBtn = document.querySelector('.grid-toggle-btn');
        this.filterTriggerBtn = document.querySelector('.filter-trigger-btn');
        this.productsGrid = document.querySelector('.products-grid');
        this.iconSingle = document.querySelector('.grid-icon-single');
        this.iconDouble = document.querySelector('.grid-icon-double');
        
        this.init();
    }
    
    init() {
        if (!this.gridToggleBtn || !this.productsGrid) return;
        
        this.gridToggleBtn.addEventListener('click', () => {
            this.toggleLayout();
        });
        
        if (this.filterTriggerBtn) {
            this.filterTriggerBtn.addEventListener('click', () => {
                this.showFilterModal();
            });
        }
    }
    
    toggleLayout() {
        const isSingleCol = this.productsGrid.classList.toggle('grid-single-col');
        
        if (isSingleCol) {
            // Show double grid icon to switch back to double column
            if (this.iconSingle) this.iconSingle.style.display = 'none';
            if (this.iconDouble) this.iconDouble.style.display = 'block';
        } else {
            // Show single list icon to switch to single column
            if (this.iconSingle) this.iconSingle.style.display = 'block';
            if (this.iconDouble) this.iconDouble.style.display = 'none';
        }
    }
    
    showFilterModal() {
        const notification = document.createElement('div');
        notification.textContent = 'Filters functionality coming soon!';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: #2c3e50;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// ===================================
// INITIALIZE ALL COMPONENTS
// ===================================

const initializeWebsite = () => {
    // Add animation styles
    addAnimationStyles();
    
    // Initialize all components
    new MobileMenu();
    new AnnouncementSlider();
    new HeroSlider();
    new StickyHeader();
    new ScrollToTop();
    new SmoothScroll();
    new ShoppingCart();
    new Wishlist();
    new Newsletter();
    new ScrollAnimations();
    new Search();
    new HeaderInteractions();
    new ProductGridController();
    
    // Log initialization
    console.log('🎨 Hunar E-commerce Website Initialized Successfully!');
};

// ===================================
// DOM CONTENT LOADED
// ===================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWebsite);
} else {
    initializeWebsite();
}

// ===================================
// PERFORMANCE MONITORING
// ===================================

window.addEventListener('load', () => {
    // Log page load time
    const loadTime = performance.now();
    console.log(`⚡ Page loaded in ${loadTime.toFixed(2)}ms`);
    
    // Check for performance issues
    if (loadTime > 3000) {
        console.warn('⚠️ Page load time is high. Consider optimization.');
    }
});
