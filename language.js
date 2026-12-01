/**
 * Are You Agency - Global Language Context
 * Provides consistent Arabic/English language support across all pages
 * Module 5: Global Language & i18n Fix
 */

// Comprehensive translations for all UI elements
const translations = {
    ar: {
        // Navigation
        'nav-home': 'الرئيسية',
        'nav-academy': 'الأكاديمية',
        'nav-cv': 'سيفيي',
        'nav-social': 'السوشال ميديا',
        'nav-consult': 'استشاراتي',
        'nav-logout': 'تسجيل الخروج',
        'nav-profile': 'حسابي',
        'nav-chat': 'شات الدعم',
        
        // Homepage Hero
        'home-title': 'حيث تلتقي الرؤية بالنتائج الملموسة',
        'home-desc': 'نقودك نحو القمة والتميز',
        
        // Services Cards
        'service-consult-title': 'حجز استشارة',
        'service-consult-desc': 'جلسات توجيه مهني احترافية.',
        'service-academy-title': 'الأكاديمية',
        'service-academy-desc': 'كورسات مهنية متطورة.',
        'service-cv-title': 'بناء CV',
        'service-cv-desc': 'سيرة ذاتية متوافقة مع أنظمة الـ ATS.',
        'service-social-title': 'السوشال ميديا',
        'service-social-desc': 'بناء الهوية الشخصية الرقمية.',
        
        // Common Buttons
        'btn-start': 'ابدأ الآن',
        'btn-build': 'ابدأ البناء',
        'btn-submit': 'إرسال',
        'btn-save': 'حفظ',
        'btn-delete': 'حذف',
        'btn-edit': 'تعديل',
        'btn-cancel': 'إلغاء',
        'btn-download': 'تحميل',
        'btn-next': 'التالي',
        'btn-back': 'رجوع',
        'btn-confirm': 'تأكيد',
        'btn-upload': 'رفع ملف',
        'btn-add': 'إضافة',
        'btn-close': 'إغلاق',
        'btn-view': 'عرض',
        'btn-book': 'احجز الآن',
        'btn-explore': 'استعرض',
        
        // CV Builder Steps
        'cv-step1': 'اختر الباقة',
        'cv-step2': 'اختر القالب',
        'cv-step3': 'أدخل البيانات',
        'cv-step4': 'تحميل',
        'cv-basic-plan': 'الباقة الأساسية',
        'cv-basic-desc': 'سيرة ذاتية PDF احترافية متوافقة مع أنظمة الـ ATS العالمية.',
        'cv-basic-price': '15.00 JOD',
        'cv-pro-plan': 'الباقة الاحترافية',
        'cv-pro-desc': 'Web CV - موقع شخصي تفاعلي مع رابط خاص بك لمشاركته فوراً.',
        'cv-pro-price': '35.00 JOD',
        'cv-pdf-export': 'تحميل بصيغة PDF',
        'cv-word-export': 'تحميل بصيغة Word',
        'cv-preview': 'معاينة',
        'cv-ats-badge': 'متوافق مع ATS',
        
        // CV Form Fields
        'cv-field-name': 'الاسم الكامل',
        'cv-field-job': 'المسمى الوظيفي',
        'cv-field-email': 'البريد الإلكتروني',
        'cv-field-phone': 'رقم الهاتف',
        'cv-field-location': 'موقع السكن',
        'cv-field-bio': 'نبذة تعريفية',
        'cv-field-education': 'التعليم',
        'cv-field-experience': 'الخبرات العملية',
        'cv-field-skills': 'المهارات',
        'cv-field-languages': 'اللغات',
        'cv-field-degree': 'الدرجة العلمية',
        'cv-field-major': 'التخصص',
        'cv-field-school': 'المؤسسة التعليمية',
        'cv-field-company': 'اسم الشركة',
        'cv-field-period': 'تاريخ التوظيف',
        'cv-field-tasks': 'المهام والإنجازات',
        'cv-field-linkedin': 'LinkedIn',
        'cv-field-website': 'الموقع الشخصي',
        
        // Footer
        'footer-contact': 'تواصل معنا',
        'footer-support': 'الدعم الفني',
        'footer-terms': 'الشروط والأحكام',
        'footer-rights': 'جميع الحقوق محفوظة',
        'footer-wa-text': 'تواصل معنا',
        
        // Notifications
        'notif-title': 'الإشعارات',
        'notif-mark-read': 'تحديد الكل كمقروء',
        'notif-none': 'لا توجد تنبيهات حالياً',
        'notif-new-message': 'رسالة جديدة من الدعم',
        
        // Admin Dashboard
        'admin-dashboard': 'لوحة التحكم',
        'admin-welcome': 'مرحباً',
        'admin-users': 'إدارة المستخدمين',
        'admin-ads': 'إدارة الإعلانات',
        'admin-stats': 'الإحصائيات',
        'admin-pricing': 'إدارة الأسعار',
        'admin-consultations': 'إدارة الاستشارات',
        'admin-courses': 'منشئ الدورات',
        'admin-stat-users': 'مستخدم مسجل',
        'admin-stat-consults': 'طلب استشارة',
        'admin-stat-courses': 'دورة تعليمية',
        
        // User Profile
        'profile-title': 'حسابي',
        'profile-name': 'الاسم',
        'profile-email': 'البريد الإلكتروني',
        'profile-phone': 'رقم الهاتف',
        'profile-edit': 'تعديل الملف الشخصي',
        'profile-save': 'حفظ التغييرات',
        
        // Messages
        'msg-confirm-logout': 'هل أنت متأكد من تسجيل الخروج؟',
        'msg-success-save': 'تم الحفظ بنجاح!',
        'msg-error-save': 'حدث خطأ أثناء الحفظ',
        'msg-loading': 'جاري التحميل...',
        'msg-welcome': 'مرحباً، ',
        
        // Community
        'community-title': 'دليل السيرات الذاتية',
        'community-desc': 'تصفح السيرات الذاتية العامة لأعضاء مجتمعنا',
        'community-bot-check': 'التحقق من أنك لست روبوت',
        'community-enter': 'دخول',
        
        // Privacy
        'privacy-public': 'عام',
        'privacy-private': 'خاص',
        'privacy-toggle': 'جعل ملفي',
    },
    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-academy': 'Academy',
        'nav-cv': 'My CV',
        'nav-social': 'Social Media',
        'nav-consult': 'Consultations',
        'nav-logout': 'Logout',
        'nav-profile': 'Profile',
        'nav-chat': 'Support Chat',
        
        // Homepage Hero
        'home-title': 'Where Vision Meets Results',
        'home-desc': 'Leading you to peak performance and excellence',
        
        // Services Cards
        'service-consult-title': 'Book Consultation',
        'service-consult-desc': 'Professional career guidance sessions.',
        'service-academy-title': 'Academy',
        'service-academy-desc': 'Advanced professional courses.',
        'service-cv-title': 'Build CV',
        'service-cv-desc': 'ATS-friendly resumes.',
        'service-social-title': 'Social Media',
        'service-social-desc': 'Build your digital identity.',
        
        // Common Buttons
        'btn-start': 'Start Now',
        'btn-build': 'Start Building',
        'btn-submit': 'Submit',
        'btn-save': 'Save',
        'btn-delete': 'Delete',
        'btn-edit': 'Edit',
        'btn-cancel': 'Cancel',
        'btn-download': 'Download',
        'btn-next': 'Next',
        'btn-back': 'Back',
        'btn-confirm': 'Confirm',
        'btn-upload': 'Upload File',
        'btn-add': 'Add',
        'btn-close': 'Close',
        'btn-view': 'View',
        'btn-book': 'Book Now',
        'btn-explore': 'Explore',
        
        // CV Builder Steps
        'cv-step1': 'Select Package',
        'cv-step2': 'Choose Template',
        'cv-step3': 'Enter Details',
        'cv-step4': 'Download',
        'cv-basic-plan': 'Basic Package',
        'cv-basic-desc': 'Professional PDF resume compatible with global ATS systems.',
        'cv-basic-price': '15.00 JOD',
        'cv-pro-plan': 'Professional Package',
        'cv-pro-desc': 'Web CV - Interactive personal website with your own shareable link.',
        'cv-pro-price': '35.00 JOD',
        'cv-pdf-export': 'Download as PDF',
        'cv-word-export': 'Download as Word',
        'cv-preview': 'Preview',
        'cv-ats-badge': 'ATS Friendly',
        
        // CV Form Fields
        'cv-field-name': 'Full Name',
        'cv-field-job': 'Job Title',
        'cv-field-email': 'Email Address',
        'cv-field-phone': 'Phone Number',
        'cv-field-location': 'Location',
        'cv-field-bio': 'Profile Summary',
        'cv-field-education': 'Education',
        'cv-field-experience': 'Work Experience',
        'cv-field-skills': 'Skills',
        'cv-field-languages': 'Languages',
        'cv-field-degree': 'Degree',
        'cv-field-major': 'Major',
        'cv-field-school': 'School',
        'cv-field-company': 'Company',
        'cv-field-period': 'Employment Period',
        'cv-field-tasks': 'Tasks & Achievements',
        'cv-field-linkedin': 'LinkedIn',
        'cv-field-website': 'Personal Website',
        
        // Footer
        'footer-contact': 'Contact Us',
        'footer-support': 'Support',
        'footer-terms': 'Terms & Conditions',
        'footer-rights': 'All rights reserved',
        'footer-wa-text': 'Contact Us',
        
        // Notifications
        'notif-title': 'Notifications',
        'notif-mark-read': 'Mark all as read',
        'notif-none': 'No notifications yet',
        'notif-new-message': 'New message from support',
        
        // Admin Dashboard
        'admin-dashboard': 'Dashboard',
        'admin-welcome': 'Welcome',
        'admin-users': 'User Management',
        'admin-ads': 'Ads Management',
        'admin-stats': 'Statistics',
        'admin-pricing': 'Pricing Management',
        'admin-consultations': 'Consultations',
        'admin-courses': 'Course Builder',
        'admin-stat-users': 'Registered Users',
        'admin-stat-consults': 'Consultation Requests',
        'admin-stat-courses': 'Courses',
        
        // User Profile
        'profile-title': 'My Profile',
        'profile-name': 'Name',
        'profile-email': 'Email',
        'profile-phone': 'Phone',
        'profile-edit': 'Edit Profile',
        'profile-save': 'Save Changes',
        
        // Messages
        'msg-confirm-logout': 'Are you sure you want to logout?',
        'msg-success-save': 'Saved successfully!',
        'msg-error-save': 'Error saving data',
        'msg-loading': 'Loading...',
        'msg-welcome': 'Welcome, ',
        
        // Community
        'community-title': 'CV Directory',
        'community-desc': 'Browse public CVs from our community members',
        'community-bot-check': 'Verify you are not a robot',
        'community-enter': 'Enter',
        
        // Privacy
        'privacy-public': 'Public',
        'privacy-private': 'Private',
        'privacy-toggle': 'Make my profile',
    }
};

/**
 * Global Language Context Manager
 * Handles language switching, persistence, and UI updates
 */
const LanguageContext = {
    // Current language state
    currentLang: 'ar',
    
    // Supported languages
    supportedLanguages: ['ar', 'en'],
    
    /**
     * Initialize the language context
     * Called on page load to restore saved language preference
     */
    init() {
        // Get saved language from localStorage or default to Arabic
        const savedLang = localStorage.getItem('agency_lang');
        if (savedLang && this.supportedLanguages.includes(savedLang)) {
            this.currentLang = savedLang;
        }
        
        // Apply language to current page
        this.applyLanguage(this.currentLang);
        
        // Listen for language changes from other tabs/windows
        window.addEventListener('storage', (e) => {
            if (e.key === 'agency_lang' && e.newValue) {
                this.currentLang = e.newValue;
                this.applyLanguage(this.currentLang);
            }
        });
    },
    
    /**
     * Set the current language
     * @param {string} lang - Language code ('ar' or 'en')
     */
    setLanguage(lang) {
        if (!this.supportedLanguages.includes(lang)) {
            console.warn(`Language '${lang}' is not supported`);
            return;
        }
        
        this.currentLang = lang;
        localStorage.setItem('agency_lang', lang);
        this.applyLanguage(lang);
        
        // Dispatch custom event for components that need to react
        window.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language: lang } 
        }));
    },
    
    /**
     * Toggle between Arabic and English
     */
    toggle() {
        const newLang = this.currentLang === 'ar' ? 'en' : 'ar';
        this.setLanguage(newLang);
    },
    
    /**
     * Apply language settings to the current page
     * Updates HTML attributes, text content, and layout direction
     * @param {string} lang - Language code
     */
    applyLanguage(lang) {
        const isRTL = lang === 'ar';
        
        // Update HTML attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
        
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);
            
            // Update text content
            if (translation && translation !== key) {
                el.textContent = translation;
            }
        });
        
        // Update placeholders for input elements
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const translation = this.t(key);
            if (translation && translation !== key) {
                el.placeholder = translation;
            }
        });
        
        // Update title attributes
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = this.t(key);
            if (translation && translation !== key) {
                el.title = translation;
            }
        });
        
        // Update language toggle button text
        const langBtnText = document.getElementById('langBtnText');
        if (langBtnText) {
            langBtnText.textContent = isRTL ? 'English' : 'العربية';
        }
        
        // Update page title if there's a translation
        const titleKey = document.documentElement.getAttribute('data-i18n-title-key');
        if (titleKey) {
            const titleTranslation = this.t(titleKey);
            if (titleTranslation && titleTranslation !== titleKey) {
                document.title = titleTranslation;
            }
        }
    },
    
    /**
     * Get translation for a key
     * @param {string} key - Translation key
     * @returns {string} Translated text or the key if not found
     */
    t(key) {
        if (!key) return '';
        
        const langTranslations = translations[this.currentLang];
        if (langTranslations && langTranslations[key] !== undefined) {
            return langTranslations[key];
        }
        
        // Fallback to other language if not found
        const fallbackLang = this.currentLang === 'ar' ? 'en' : 'ar';
        if (translations[fallbackLang] && translations[fallbackLang][key] !== undefined) {
            return translations[fallbackLang][key];
        }
        
        // Return key if no translation found
        return key;
    },
    
    /**
     * Get current language code
     * @returns {string} Current language code
     */
    getCurrentLang() {
        return this.currentLang;
    },
    
    /**
     * Check if current language is RTL
     * @returns {boolean} True if current language is right-to-left
     */
    isRTL() {
        return this.currentLang === 'ar';
    }
};

/**
 * Helper function to get translation (shorthand for LanguageContext.t)
 * @param {string} key - Translation key
 * @returns {string} Translated text
 */
function __(key) {
    return LanguageContext.t(key);
}

/**
 * Initialize language context when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    LanguageContext.init();
    // TEST: Verify that the language is initialized correctly on page load.
    // TEST: Verify that the UI elements are translated correctly based on the current language.
});

// Export for use in other modules (if using ES modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LanguageContext, translations, __ };
}