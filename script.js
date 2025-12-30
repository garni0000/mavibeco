// ===== CONFIGURATION & INITIALIZATION =====
// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    setupEventListeners();
    detectMobileDevice();
    initializeAnalytics();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Hero CTA button
    const heroCTA = document.getElementById('hero-cta');
    if (heroCTA) {
        heroCTA.addEventListener('click', () => {
            scrollToSection('platforms');
            trackEvent('hero_cta_click', { location: 'hero' });
        });
    }

    // Urgency CTA button
    const urgencyCTA = document.getElementById('urgency-cta');
    if (urgencyCTA) {
        urgencyCTA.addEventListener('click', () => {
            scrollToSection('platforms');
            trackEvent('urgency_cta_click', { location: 'urgency_section' });
        });
    }

    // Platform download buttons
    const downloadButtons = document.querySelectorAll('.btn-download');
    downloadButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            handlePlatformAction(e.target, 'apk');
        });
    });

    // Platform signup buttons
    const signupButtons = document.querySelectorAll('.btn-secondary[data-platform]');
    signupButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            handlePlatformAction(e.target, 'signup');
        });
    });

    // Close mobile alert
    const closeAlert = document.getElementById('close-alert');
    if (closeAlert) {
        closeAlert.addEventListener('click', () => {
            hideMobileAlert();
        });
    }

    // Add smooth scroll to anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Add intersection observer for animations
    initializeAnimations();
}

// ===== PLATFORM ACTIONS =====
function handlePlatformAction(button, action) {
    const platform = button.getAttribute('data-platform');
    
    if (!platform) {
        console.error('Platform not specified');
        return;
    }

    // Get URL from environment config
    const url = getPlatformURL(platform, action);
    
    if (!url) {
        console.error(`URL not found for platform: ${platform}, action: ${action}`);
        showNotification('Service temporairement indisponible', 'error');
        return;
    }

    // Track the click
    trackEvent('platform_click', {
        platform: platform,
        action: action,
        url: url
    });

    // Add visual feedback
    button.classList.add('loading');
    button.disabled = true;

    // Simulate loading state
    setTimeout(() => {
        button.classList.remove('loading');
        button.disabled = false;
        
        // Open URL
        window.open(url, '_blank', 'noopener,noreferrer');
        
        // Show success notification
        showNotification('Redirection en cours...', 'success');
    }, 500);
}

// Get platform URL from environment config
function getPlatformURL(platform, action) {
    if (typeof PLATFORM_CONFIG === 'undefined') {
        console.warn('PLATFORM_CONFIG not loaded, using fallback URLs');
        return getFallbackURL(platform, action);
    }

    const platformConfig = PLATFORM_CONFIG[platform];
    if (!platformConfig) {
        return getFallbackURL(platform, action);
    }

    return action === 'apk' ? platformConfig.apkUrl : platformConfig.signupUrl;
}

// Fallback URLs if config is not loaded
function getFallbackURL(platform, action) {
    const fallbackURLs = {
        '1xbet': {
            apk: 'https://1xbet.com',
            signup: 'https://1xbet.com/register'
        },
        'betwinner': {
            apk: 'https://betwinner.com',
            signup: 'https://betwinner.com/register'
        },
        'melbet': {
            apk: 'https://melbet.com',
            signup: 'https://melbet.com/register'
        },
        '22bet': {
            apk: 'https://22bet.com',
            signup: 'https://22bet.com/register'
        }
    };

    return fallbackURLs[platform]?.[action] || '#';
}

// ===== MOBILE DETECTION =====
function detectMobileDevice() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isAndroid = /android/i.test(userAgent);
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !window.MSStream;
    const isMobile = isAndroid || isIOS;

    // Store device info
    window.deviceInfo = {
        isMobile: isMobile,
        isAndroid: isAndroid,
        isIOS: isIOS
    };

    // Show Android APK alert if on Android
    if (isAndroid) {
        setTimeout(() => {
            showMobileAlert();
        }, 3000); // Show after 3 seconds
    }

    // Track device type
    trackEvent('device_detected', {
        type: isMobile ? 'mobile' : 'desktop',
        os: isAndroid ? 'android' : isIOS ? 'ios' : 'other'
    });
}

function showMobileAlert() {
    const alert = document.getElementById('mobile-alert');
    if (alert) {
        alert.classList.add('show');
    }
}

function hideMobileAlert() {
    const alert = document.getElementById('mobile-alert');
    if (alert) {
        alert.classList.remove('show');
    }
}

// ===== ANIMATIONS =====
function initializeAnimations() {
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

    // Observe platform cards
    const cards = document.querySelectorAll('.platform-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe trust items
    const trustItems = document.querySelectorAll('.trust-item');
    trustItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        observer.observe(item);
    });

    // Observe steps
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(step);
    });
}

// ===== UTILITY FUNCTIONS =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
        max-width: 300px;
    `;
    notification.textContent = message;

    // Add to DOM
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ===== ANALYTICS & TRACKING =====
function initializeAnalytics() {
    // Placeholder for analytics initialization
    // In production, integrate with Google Analytics, Facebook Pixel, etc.
    console.log('Analytics initialized');
    
    // Track page view
    trackEvent('page_view', {
        page: 'landing',
        timestamp: new Date().toISOString(),
        referrer: document.referrer
    });
}

function trackEvent(eventName, eventData = {}) {
    // Placeholder for event tracking
    // In production, send to analytics service
    
    const event = {
        name: eventName,
        data: eventData,
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        device: window.deviceInfo || {}
    };

    console.log('Track Event:', event);

    // Example: Send to Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }

    // Example: Send to Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, eventData);
    }

    // Example: Send to custom analytics endpoint
    if (typeof ANALYTICS_ENDPOINT !== 'undefined') {
        fetch(ANALYTICS_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(event)
        }).catch(err => console.error('Analytics error:', err));
    }
}

// ===== PERFORMANCE OPTIMIZATION =====
// Lazy load images when they come into view
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===== ADDITIONAL FEATURES =====
// Track time on page
let pageLoadTime = Date.now();

window.addEventListener('beforeunload', () => {
    const timeOnPage = Math.round((Date.now() - pageLoadTime) / 1000);
    trackEvent('time_on_page', { seconds: timeOnPage });
});

// Track scroll depth
let maxScrollDepth = 0;

window.addEventListener('scroll', () => {
    const scrollPercentage = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );
    
    if (scrollPercentage > maxScrollDepth) {
        maxScrollDepth = scrollPercentage;
        
        // Track milestones
        if (scrollPercentage >= 25 && scrollPercentage < 50) {
            trackEvent('scroll_depth', { depth: '25%' });
        } else if (scrollPercentage >= 50 && scrollPercentage < 75) {
            trackEvent('scroll_depth', { depth: '50%' });
        } else if (scrollPercentage >= 75 && scrollPercentage < 100) {
            trackEvent('scroll_depth', { depth: '75%' });
        } else if (scrollPercentage >= 100) {
            trackEvent('scroll_depth', { depth: '100%' });
        }
    }
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .loading {
        position: relative;
        pointer-events: none;
        opacity: 0.7;
    }
    
    .loading::after {
        content: '';
        position: absolute;
        width: 16px;
        height: 16px;
        top: 50%;
        left: 50%;
        margin-left: -8px;
        margin-top: -8px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 0.6s linear infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Export functions for external use
window.platformApp = {
    trackEvent,
    showNotification,
    scrollToSection,
    handlePlatformAction
};
