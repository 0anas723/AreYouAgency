# Are You Agency - Comprehensive Implementation Plan

## Project Overview
A specialized SaaS platform for professional CV building, web portfolio creation, and career development services.

---

## Module Analysis Summary

### 1. PDF CV Templates Analysis (from pdfcv folder)

Based on the 8 reference PDFs, here are the identified ATS-compliant template structures:

| Template ID | Name | Layout Style | Key Features |
|-------------|------|--------------|--------------|
| 1 | Classic ATS | Centered header, single column | Simple, clean, maximum ATS compatibility |
| 2 | Modern Split | Two-column with sidebar | Skills/contact in sidebar, main content on right |
| 3 | Professional | Top border accent | Purple accent line, clean sections |
| 4 | Executive | Left border accent | Bold left border, executive feel |
| 5 | Summary First | Summary-focused | Profile summary at top, skills inline |
| 6 | Technical | Skills-focused | Technical skills prominent, compact |
| 7 | Bilingual | RTL/LTR support | Arabic/English toggle support |
| 8 | Creative | Modern creative | Unique layout for creative fields |

### 2. Current Project State

**Existing Files:**
- `index.html` - Homepage with services cards and hero section
- `script.js` - Core JavaScript with i18n, notifications, CV builder logic
- `cv-builder.html` - CV builder with 4-step process
- `web-view.html` - Web CV viewer with Three.js backgrounds
- `admin-dashboard.html` - Basic admin panel with role-based tabs
- `firebase.json` - Firebase hosting configuration

**Current Features:**
- Firebase Realtime Database integration
- Basic localStorage-based i18n (only works on homepage)
- 4 CV templates in builder
- Web CV with 3 themes (stars, matrix, purple-night)
- Basic admin dashboard with stats, users, pricing management
- Dynamic ads system with localStorage

**Issues to Fix:**
- Language toggle only works on homepage (needs global context)
- VIP Package needs to be removed
- Need 10 ATS-compliant templates (currently have 4)
- Need Word (.docx) export
- Need dynamic routing for Web CV
- Need proper RBAC with Super Admin hierarchy

---

## Implementation Priority & Roadmap

### Phase 1: Foundation (Immediate)

**Module 5: Global Language & i18n Fix**
- Create global language context that persists across all pages
- Fix language toggle to work on all routes
- Add comprehensive AR/EN translations

**Module 3: Advanced RBAC Admin Dashboard**
- Implement proper role hierarchy
- Super Admin can create/manage other admins
- Department-specific access (Academy, Accounting, Consultations)

### Phase 2: Core Features

**Module 1: ATS-Compliant PDF CV Builder**
- Create 10 professional templates
- Remove VIP Package
- Add bilingual support (AR/EN)
- Implement PDF and Word export

**Module 2: Dynamic Web CV & Portfolio System**
- Dynamic routing (areyouagency.com/[username])
- Theme selection system
- Public/Private toggle

### Phase 3: Enhanced Features

**Module 4: Global Homepage & UI Enhancements**
- Dynamic ads carousel with admin CMS
- Community directory with CAPTCHA
- Privacy controls

---

## Proposed Database Schema (PostgreSQL with Prisma)

```prisma
// User Management
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String
  phone     String?
  avatar    String?
  role      Role     @default(USER)
  username  String?  @unique
  isPublic  Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  USER
  SUPER_ADMIN
  ADMIN_MANAGER
  ACADEMY_ADMIN
  ACCOUNTING_ADMIN
  CONSULTANT_ADMIN
  CV_SPECIALIST
  CONSULTANT
}

// CV Templates
model CVTemplate {
  id          String   @id @default(cuid())
  name        String
  nameAr      String
  layout      String   // JSON layout config
  isATS       Boolean  @default(true)
  isPremium   Boolean  @default(false)
  isActive    Boolean  @default(true)
}

// CV Data
model CVData {
  id        String   @id @default(cuid())
  userId    String   @unique
  templateId String
  language  String   @default("ar")
  fullName  String
  jobTitle  String
  email     String
  phone     String?
  location  String?
  avatar    String?
  bio       String?
  // ... other fields
}

// Web CV
model WebCV {
  id        String   @id @default(cuid())
  userId    String
  slug      String   @unique
  themeId   String
  isPublic  Boolean  @default(false)
  pdfCVUrl  String?
}

// Homepage Ads
model HomepageAd {
  id        String   @id @default(cuid())
  imageUrl  String
  targetUrl String?
  duration  Int      @default(5000)
  sortOrder Int      @default(0)
  isActive  Boolean  @default(true)
}
```

---

## Implementation Steps

### Step 1: Fix Global Language System (Module 5)

Create a new `language.js` file that provides global language context:

```javascript
// language.js - Global Language Context
const LanguageContext = {
  currentLang: 'ar',
  
  init() {
    this.currentLang = localStorage.getItem('agency_lang') || 'ar';
    this.applyLanguage(this.currentLang);
  },
  
  setLanguage(lang) {
    if (!['ar', 'en'].includes(lang)) return;
    this.currentLang = lang;
    localStorage.setItem('agency_lang', lang);
    this.applyLanguage(lang);
    // Dispatch custom event for other pages to listen
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
  },
  
  applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
    
    // Update language toggle button text
    const langBtn = document.getElementById('langBtnText');
    if (langBtn) {
      langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
    }
  },
  
  t(key) {
    return translations[this.currentLang]?.[key] || key;
  }
};

// Comprehensive translations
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
    
    // Homepage
    'home-title': 'حيث تلتقي الرؤية بالنتائج الملموسة',
    'home-desc': 'نقودك نحو القمة والتميز',
    
    // Services
    'service-consult-title': 'حجز استشارة',
    'service-consult-desc': 'جلسات توجيه مهني احترافية.',
    'service-academy-title': 'الأكاديمية',
    'service-academy-desc': 'كورسات مهنية متطورة.',
    'service-cv-title': 'بناء CV',
    'service-cv-desc': 'سيرة ذاتية متوافقة مع أنظمة الـ ATS.',
    'service-social-title': 'السوشال ميديا',
    'service-social-desc': 'بناء الهوية الشخصية الرقمية.',
    
    // Common
    'btn-start': 'ابدأ الآن',
    'btn-build': 'ابدأ البناء',
    'btn-submit': 'إرسال',
    'btn-save': 'حفظ',
    'btn-delete': 'حذف',
    'btn-edit': 'تعديل',
    'btn-cancel': 'إلغاء',
    'btn-download': 'تحميل',
    
    // CV Builder
    'cv-step1': 'اختر الباقة',
    'cv-step2': 'اختر القالب',
    'cv-step3': 'أدخل البيانات',
    'cv-step4': 'تحميل',
    'cv-basic-plan': 'الباقة الأساسية',
    'cv-pro-plan': 'الباقة الاحترافية',
    'cv-pdf-export': 'تحميل بصيغة PDF',
    'cv-word-export': 'تحميل بصيغة Word',
    
    // Footer
    'footer-contact': 'تواصل معنا',
    'footer-support': 'الدعم الفني',
    'footer-terms': 'الشروط',
    'footer-rights': 'جميع الحقوق محفوظة',
    
    // Notifications
    'notif-title': 'الإشعارات',
    'notif-mark-read': 'تحديد الكل كمقروء',
    'notif-none': 'لا توجد تنبيهات حالياً',
    
    // Admin
    'admin-dashboard': 'لوحة التحكم',
    'admin-users': 'إدارة المستخدمين',
    'admin-ads': 'إدارة الإعلانات',
    'admin-stats': 'الإحصائيات',
    'admin-pricing': 'إدارة الأسعار',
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
    
    // Homepage
    'home-title': 'Where Vision Meets Results',
    'home-desc': 'Leading you to peak performance and excellence',
    
    // Services
    'service-consult-title': 'Book Consultation',
    'service-consult-desc': 'Professional career guidance sessions.',
    'service-academy-title': 'Academy',
    'service-academy-desc': 'Advanced professional courses.',
    'service-cv-title': 'Build CV',
    'service-cv-desc': 'ATS-friendly resumes.',
    'service-social-title': 'Social Media',
    'service-social-desc': 'Build your digital identity.',
    
    // Common
    'btn-start': 'Start Now',
    'btn-build': 'Start Building',
    'btn-submit': 'Submit',
    'btn-save': 'Save',
    'btn-delete': 'Delete',
    'btn-edit': 'Edit',
    'btn-cancel': 'Cancel',
    'btn-download': 'Download',
    
    // CV Builder
    'cv-step1': 'Select Package',
    'cv-step2': 'Choose Template',
    'cv-step3': 'Enter Details',
    'cv-step4': 'Download',
    'cv-basic-plan': 'Basic Package',
    'cv-pro-plan': 'Professional Package',
    'cv-pdf-export': 'Download as PDF',
    'cv-word-export': 'Download as Word',
    
    // Footer
    'footer-contact': 'Contact Us',
    'footer-support': 'Support',
    'footer-terms': 'Terms',
    'footer-rights': 'All rights reserved',
    
    // Notifications
    'notif-title': 'Notifications',
    'notif-mark-read': 'Mark all as read',
    'notif-none': 'No notifications yet',
    
    // Admin
    'admin-dashboard': 'Dashboard',
    'admin-users': 'User Management',
    'admin-ads': 'Ads Management',
    'admin-stats': 'Statistics',
    'admin-pricing': 'Pricing Management',
  }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  LanguageContext.init();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LanguageContext, translations };
}
```

### Step 2: Update All HTML Files to Use Global Language

Each HTML file needs to:
1. Include the `language.js` script
2. Use `data-i18n` attributes for all text elements
3. Call `LanguageContext.init()` on page load

### Step 3: Implement RBAC System

Update the admin dashboard with proper role hierarchy:

```javascript
// rbac.js - Role-Based Access Control
const RBAC = {
  // Role hierarchy definition
  hierarchy: {
    super_admin: ['admin_manager', 'academy_admin', 'accounting_admin', 'consultant_admin', 'cv_specialist', 'consultant', 'user'],
    admin_manager: ['cv_specialist', 'consultant', 'user'],
    academy_admin: ['user'],
    accounting_admin: ['user'],
    consultant_admin: ['consultant', 'user'],
    cv_specialist: ['user'],
    consultant: ['user'],
    user: []
  },
  
  // Permissions for each role
  permissions: {
    super_admin: ['*'], // All permissions
    admin_manager: ['users.view', 'users.edit', 'stats.view', 'pricing.manage', 'ads.manage'],
    academy_admin: ['academy.manage', 'courses.view', 'courses.edit'],
    accounting_admin: ['orders.view', 'payments.view', 'reports.view'],
    consultant_admin: ['consultations.view', 'consultations.manage', 'consultants.manage'],
    cv_specialist: ['cv.view', 'cv.edit', 'templates.manage'],
    consultant: ['consultations.view', 'consultations.accept'],
    user: ['profile.view', 'profile.edit', 'cv.create']
  },
  
  // Check if user has permission
  hasPermission(userRole, permission) {
    const userPermissions = this.permissions[userRole] || [];
    return userPermissions.includes('*') || userPermissions.includes(permission);
  },
  
  // Check if role can manage another role
  canManage(managerRole, targetRole) {
    return this.hierarchy[managerRole]?.includes(targetRole) || false;
  },
  
  // Get all roles that a role can manage
  getManageableRoles(role) {
    return this.hierarchy[role] || [];
  }
};
```

### Step 4: Create 10 ATS-Compliant Templates

Based on the PDF analysis, create 10 professional templates:

```javascript
// templates.js - CV Templates Engine
const CVTemplates = {
  templates: [
    {
      id: 1,
      name: 'Classic ATS',
      nameAr: 'الكلاسيكي',
      layout: 'single-column',
      features: ['ATS-friendly', 'Clean design', 'Professional'],
      render: (data) => this.renderClassic(data)
    },
    {
      id: 2,
      name: 'Modern Split',
      nameAr: 'العمود الجانبي',
      layout: 'two-column',
      features: ['Sidebar', 'Modern', 'Skills highlight'],
      render: (data) => this.renderSplit(data)
    },
    // ... 8 more templates
  ],
  
  renderClassic(data) {
    return `
      <div class="ats-template-1">
        <header style="text-align:center; border-bottom:2px solid #333; padding-bottom:15px;">
          ${data.avatar ? `<img src="${data.avatar}" style="width:100px;height:100px;border-radius:50%;">` : ''}
          <h1>${data.fullName}</h1>
          <p>${data.jobTitle}</p>
          <p>${data.email} | ${data.phone} | ${data.location}</p>
        </header>
        <!-- Rest of template -->
      </div>
    `;
  },
  
  // ... other render methods
};
```

---

## File Structure After Implementation

```
الصفحة الرايسية/
├── index.html              # Homepage
├── script.js               # Core JavaScript
├── language.js             # Global language context (NEW)
├── rbac.js                 # Role-based access control (NEW)
├── templates.js            # CV templates engine (NEW)
├── style.css               # Global styles
├── cv-builder.html         # CV Builder
├── web-view.html           # Web CV Viewer
├── admin-dashboard.html    # Admin Dashboard
├── profile.html            # User Profile
├── community.html          # Community Directory
├── robot-check.html        # CAPTCHA/Bot Check
├── academy.html            # Academy page
├── consultations.html      # Consultations page
├── social-media.html       # Social Media page
├── pdfcv/                  # Reference PDFs
└── firebase/               # Firebase configuration
```

---

## Next Steps

1. **Immediate:** Implement `language.js` and update all HTML files
2. **Short-term:** Implement RBAC system in admin dashboard
3. **Medium-term:** Create 10 CV templates and add Word export
4. **Long-term:** Set up PostgreSQL database and migrate from Firebase

Would you like me to proceed with implementing these changes?