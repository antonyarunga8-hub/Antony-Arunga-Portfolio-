/**
 * Centralized Portfolio Feature Flags & Public Configuration
 * Reversible controls for visibility, integrations, and ecosystem routing.
 */
(function (global) {
    'use strict';

    const API_BASE_URL = (typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
        ? 'http://localhost:5000/api'
        : 'https://my-portfolio-2026-1.onrender.com/api';

    global.PORTFOLIO_CONFIG = {
        SHOW_RESUME_SECTION: false,
        API_BASE_URL: API_BASE_URL,
        WHATSAPP_PHONE: '254702398699',
        WHATSAPP_DISPLAY: '+254 702 398 699',
        EMAIL: 'antonyarunga8@gmail.com',
        ARUNGASTUDIO: {
            HOME: 'https://arunga-studio.web.app/',
            PRODUCTS: 'https://arunga-studio.web.app/products',
            CHECKOUT: 'https://arunga-studio.web.app/checkout',
            PATHWAYS: 'https://arunga-studio.web.app/pathways',
            RESOURCES: 'https://arunga-studio.web.app/resources',
            // The community page issues the current Discord invitation, so none is stored here.
            COMMUNITY: 'https://arunga-studio.web.app/community',
            YOUTUBE: 'https://www.youtube.com/@arungastudio',
            CONTACT: 'https://arunga-studio.web.app/contact'
        },
        SOCIAL: {
            GITHUB: 'https://github.com/antonyarunga8-hub',
            LINKEDIN: 'https://www.linkedin.com/in/antony-arunga-b1935138a/',
            TWITTER: 'https://x.com/ArungaAnto79652'
        }
    };
})(window);
