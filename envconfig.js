// ===== ENVIRONMENT CONFIGURATION =====
// This file contains all external URLs and configuration for the landing page
// Update these URLs with your actual affiliate/partner links

const PLATFORM_CONFIG = {
    // 1xBet Platform
    '1xbet': {
        name: '1xBet Sport',
        apkUrl: 'https://1xbet.com/download-app', // Replace with actual APK download link
        signupUrl: 'https://1xbet.com/en/registration', // Replace with actual signup link with affiliate ID
        description: 'Plateforme premium avec bonus généreux'
    },

    // BetWinner Platform
    'betwinner': {
        name: 'BetWinner',
        apkUrl: 'https://betwinner.com/android-app', // Replace with actual APK download link
        signupUrl: 'https://betwinner.com/registration', // Replace with actual signup link with affiliate ID
        description: 'Cotes élevées et support 24/7'
    },

    // MelBet Platform
    'melbet': {
        name: 'MelBet',
        apkUrl: 'https://melbet.com/en/mobile-applications', // Replace with actual APK download link
        signupUrl: 'https://melbet.com/en/registration', // Replace with actual signup link with affiliate ID
        description: 'Application fluide et sécurisée'
    },

    // 22Bet Platform
    '22bet': {
        name: '22Bet Sport',
        apkUrl: 'https://22bet.com/mobile', // Replace with actual APK download link
        signupUrl: 'https://22bet.com/registration', // Replace with actual signup link with affiliate ID
        description: 'Plateforme fiable et intuitive'
    }
};

// ===== ANALYTICS CONFIGURATION =====
// Uncomment and configure your analytics tools

// Google Analytics
// const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
// if (typeof gtag !== 'undefined') {
//     gtag('config', GA_MEASUREMENT_ID);
// }

// Facebook Pixel
// const FB_PIXEL_ID = 'XXXXXXXXXXXXXXX';
// if (typeof fbq !== 'undefined') {
//     fbq('init', FB_PIXEL_ID);
// }

// Custom Analytics Endpoint
// const ANALYTICS_ENDPOINT = 'https://your-analytics-api.com/track';

// ===== FEATURE FLAGS =====
const FEATURE_FLAGS = {
    enableMobileAlert: true,
    enableAnimations: true,
    enableTracking: true,
    showSocialProof: true
};

// ===== CUSTOMIZATION OPTIONS =====
const CUSTOMIZATION = {
    // Brand colors (can be used to override CSS variables)
    colors: {
        primary: '#3b82f6',
        secondary: '#1e293b',
        accent: '#10b981'
    },
    
    // Text content that can be easily modified
    content: {
        heroTitle: 'La Plateforme Utilisée par les Meilleurs Parieurs',
        heroSubtitle: 'Accédez instantanément aux meilleures applications de pronostics sportifs. Sécurisé, rapide et fiable.',
        ctaText: 'Accéder à l\'Application',
        socialProofCount: '50 000',
        urgencyMessage: 'Accès Limité – Plateformes Très Demandées'
    }
};

// ===== AFFILIATE TRACKING =====
// Function to generate affiliate tracking parameters
function getAffiliateParams() {
    return {
        source: 'landing_page',
        medium: 'web',
        campaign: 'sports_platform_2024',
        // Add UTM parameters or affiliate tracking codes here
        utm_source: 'direct',
        utm_medium: 'landing',
        utm_campaign: 'sports_promo'
    };
}

// Function to build URL with tracking parameters
function buildTrackingURL(baseUrl, additionalParams = {}) {
    const url = new URL(baseUrl);
    const params = { ...getAffiliateParams(), ...additionalParams };
    
    Object.keys(params).forEach(key => {
        url.searchParams.append(key, params[key]);
    });
    
    return url.toString();
}

// ===== API ENDPOINTS (if needed) =====
const API_ENDPOINTS = {
    // Uncomment and configure if you have backend APIs
    // trackClick: 'https://your-api.com/api/track-click',
    // getOffers: 'https://your-api.com/api/offers',
    // submitLead: 'https://your-api.com/api/leads'
};

// ===== LOCALIZATION =====
const LOCALIZATION = {
    fr: {
        downloadAPK: 'Télécharger l\'APK',
        signup: 'S\'inscrire',
        continueNow: 'Continuer Maintenant',
        accessApp: 'Accéder à l\'Application',
        loading: 'Chargement...',
        redirecting: 'Redirection en cours...',
        error: 'Service temporairement indisponible'
    },
    en: {
        downloadAPK: 'Download APK',
        signup: 'Sign Up',
        continueNow: 'Continue Now',
        accessApp: 'Access Application',
        loading: 'Loading...',
        redirecting: 'Redirecting...',
        error: 'Service temporarily unavailable'
    }
};

// Default language
const DEFAULT_LANGUAGE = 'fr';

// ===== EXPORT CONFIGURATION =====
// Make configuration available globally
window.PLATFORM_CONFIG = PLATFORM_CONFIG;
window.FEATURE_FLAGS = FEATURE_FLAGS;
window.CUSTOMIZATION = CUSTOMIZATION;
window.LOCALIZATION = LOCALIZATION;
window.API_ENDPOINTS = API_ENDPOINTS;

// Export helper functions
window.getAffiliateParams = getAffiliateParams;
window.buildTrackingURL = buildTrackingURL;

// Log configuration loaded
console.log('Platform configuration loaded successfully');
console.log('Available platforms:', Object.keys(PLATFORM_CONFIG));

// ===== DEVELOPMENT/PRODUCTION MODE =====
const isDevelopment = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

if (isDevelopment) {
    console.log('🔧 Development Mode');
    console.log('Platform Config:', PLATFORM_CONFIG);
    console.log('Feature Flags:', FEATURE_FLAGS);
} else {
    console.log('🚀 Production Mode');
}

// ===== IMPORTANT INSTRUCTIONS =====
/*
 * TO CUSTOMIZE THIS LANDING PAGE:
 * 
 * 1. UPDATE PLATFORM URLS:
 *    - Replace all placeholder URLs in PLATFORM_CONFIG with your actual affiliate links
 *    - Add affiliate tracking IDs to URLs
 *    - Test all links before going live
 * 
 * 2. CONFIGURE ANALYTICS:
 *    - Uncomment and add your Google Analytics ID
 *    - Uncomment and add your Facebook Pixel ID
 *    - Configure any custom tracking endpoints
 * 
 * 3. CUSTOMIZE CONTENT:
 *    - Modify text in CUSTOMIZATION.content
 *    - Adjust colors in CUSTOMIZATION.colors
 *    - Update social proof numbers
 * 
 * 4. FEATURE FLAGS:
 *    - Enable/disable features as needed
 *    - Test thoroughly before disabling features
 * 
 * 5. SECURITY:
 *    - Never expose sensitive API keys in this file
 *    - Use environment variables for sensitive data
 *    - Implement proper backend validation
 * 
 * 6. COMPLIANCE:
 *    - Ensure all links comply with platform policies
 *    - Add proper disclaimers and age restrictions
 *    - Follow local regulations for promotional content
 */
