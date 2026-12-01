/**
 * Are You Agency - CV Templates Engine
 * Module 1: ATS-Compliant PDF CV Builder
 * 
 * 10 Professional ATS-compliant templates based on reference PDFs
 */

const CVTemplates = {
    // Template configurations
    templates: [
        {
            id: 1,
            name: 'Classic ATS',
            nameAr: 'الكلاسيكي',
            description: 'Simple, clean, single-column layout with maximum ATS compatibility',
            descriptionAr: 'تصميم بسيط وعمودي بحد أقصى للتوافق مع أنظمة ATS',
            layout: 'single-column',
            category: 'professional',
            isPremium: false,
            render: renderClassicATS
        },
        {
            id: 2,
            name: 'Modern Split',
            nameAr: 'العمود الجانبي',
            description: 'Two-column layout with sidebar for skills and contact info',
            descriptionAr: 'تصميم بعمودين مع شريط جانبي للمهارات ومعلومات الاتصال',
            layout: 'two-column',
            category: 'modern',
            isPremium: false,
            render: renderModernSplit
        },
        {
            id: 3,
            name: 'Professional',
            nameAr: 'المحترف',
            description: 'Top border accent with clean sections',
            descriptionAr: 'حد علوي ملون مع أقسام نظيفة',
            layout: 'single-column',
            category: 'professional',
            isPremium: false,
            render: renderProfessional
        },
        {
            id: 4,
            name: 'Executive',
            nameAr: 'التنفيذي',
            description: 'Left border accent for executive-level positions',
            descriptionAr: 'حد أيسر ملون للمناصب التنفيذية',
            layout: 'single-column',
            category: 'executive',
            isPremium: true,
            render: renderExecutive
        },
        {
            id: 5,
            name: 'Summary First',
            nameAr: 'الملف الشخصي أولاً',
            description: 'Profile summary prominently displayed at top',
            descriptionAr: 'الملف الشخصي معروض بشكل بارز في الأعلى',
            layout: 'single-column',
            category: 'professional',
            isPremium: false,
            render: renderSummaryFirst
        },
        {
            id: 6,
            name: 'Technical',
            nameAr: 'التقني',
            description: 'Skills-focused layout for technical professionals',
            descriptionAr: 'تصميم يركز على المهارات للمهنيين التقنيين',
            layout: 'two-column',
            category: 'technical',
            isPremium: false,
            render: renderTechnical
        },
        {
            id: 7,
            name: 'Bilingual',
            nameAr: 'ثنائي اللغة',
            description: 'Optimized for Arabic/English bilingual CVs',
            descriptionAr: 'محسن للسير الذاتية ثنائية اللغة العربية/الإنجليزية',
            layout: 'single-column',
            category: 'bilingual',
            isPremium: true,
            render: renderBilingual
        },
        {
            id: 8,
            name: 'Creative',
            nameAr: 'الإبداعي',
            description: 'Modern creative layout for design professionals',
            descriptionAr: 'تصميم إبداعي حديث لمحترفي التصميم',
            layout: 'two-column',
            category: 'creative',
            isPremium: true,
            render: renderCreative
        },
        {
            id: 9,
            name: 'Minimalist',
            nameAr: 'البسيط',
            description: 'Ultra-clean minimalist design',
            descriptionAr: 'تصميم بسيط نظيف جداً',
            layout: 'single-column',
            category: 'minimalist',
            isPremium: false,
            render: renderMinimalist
        },
        {
            id: 10,
            name: 'Academic',
            nameAr: 'الأكاديمي',
            description: 'Detailed layout for academic and research positions',
            descriptionAr: 'تصميم مفصل للمناصب الأكاديمية والبحثية',
            layout: 'single-column',
            category: 'academic',
            isPremium: true,
            render: renderAcademic
        }
    ],

    /**
     * Get template by ID
     */
    getTemplate(id) {
        return this.templates.find(t => t.id === parseInt(id));
    },

    /**
     * Get all templates
     */
    getAllTemplates() {
        return this.templates;
    },

    /**
     * Get templates by category
     */
    getTemplatesByCategory(category) {
        return this.templates.filter(t => t.category === category);
    },

    /**
     * Get free templates
     */
    getFreeTemplates() {
        return this.templates.filter(t => !t.isPremium);
    },

    /**
     * Get premium templates
     */
    getPremiumTemplates() {
        return this.templates.filter(t => t.isPremium);
    }
};

// ============================================================================
// Template Render Functions
// ============================================================================

/**
 * Template 1: Classic ATS
 * Simple, clean, single-column layout - maximum ATS compatibility
 */
function renderClassicATS(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-1" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: 'Times New Roman', serif; padding: 40px; color: #333;">
            <!-- Header -->
            <div style="text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 25px;">
                ${data.avatar ? `<img src="${data.avatar}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; margin-bottom: 15px;">` : ''}
                <h1 style="margin: 10px 0 5px; font-size: 24px; color: #000;">${data.fullName || ''}</h1>
                <p style="font-size: 14px; color: #666; margin-bottom: 10px;">${data.jobTitle || ''}</p>
                <p style="font-size: 11px; color: #888;">
                    ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                </p>
            </div>

            <!-- Profile Summary -->
            ${data.bio ? `
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 14px; color: #333; border-bottom: 1px solid #333; padding-bottom: 5px; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'النبذة التعريفية' : 'Profile Summary'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.6; color: #555;">${data.bio}</p>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 14px; color: #333; border-bottom: 1px solid #333; padding-bottom: 5px; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <strong style="font-size: 13px;">${exp.title || ''}</strong>
                                <span style="font-size: 11px; color: #666;">${exp.period || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #666; margin-bottom: 5px;">${exp.company || ''}</p>
                            <p style="font-size: 12px; line-height: 1.5; color: #555;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 14px; color: #333; border-bottom: 1px solid #333; padding-bottom: 5px; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'التعليم' : 'Education'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 10px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="font-size: 13px;">${edu.degree || ''} ${edu.major ? 'في ' + edu.major : ''}</strong>
                                <span style="font-size: 11px; color: #666;">${edu.year || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #666;">${edu.school || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Skills -->
            ${data.skills ? `
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 14px; color: #333; border-bottom: 1px solid #333; padding-bottom: 5px; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'المهارات' : 'Skills'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.skills}</p>
                </div>
            ` : ''}

            <!-- Languages -->
            ${data.languages ? `
                <div>
                    <h3 style="font-size: 14px; color: #333; border-bottom: 1px solid #333; padding-bottom: 5px; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'اللغات' : 'Languages'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.languages}</p>
                </div>
            ` : ''}
        </div>
    `;
}

/**
 * Template 2: Modern Split
 * Two-column layout with sidebar
 */
function renderModernSplit(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-2" dir="${isRTL ? 'rtl' : 'ltr'}" style="display: grid; grid-template-columns: 30% 70%; min-height: 842px; font-family: Arial, sans-serif;">
            <!-- Sidebar -->
            <div style="background: #2c3e50; color: white; padding: 30px 20px;">
                ${data.avatar ? `<img src="${data.avatar}" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin-bottom: 20px; display: block; margin-left: auto; margin-right: auto;">` : ''}
                
                <!-- Contact Info -->
                <div style="margin-bottom: 25px;">
                    <h3 style="color: #71338a; font-size: 14px; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 5px; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'معلومات الاتصال' : 'Contact'}
                    </h3>
                    ${data.email ? `<p style="font-size: 11px; margin: 5px 0; word-break: break-all;">${data.email}</p>` : ''}
                    ${data.phone ? `<p style="font-size: 11px; margin: 5px 0;">${data.phone}</p>` : ''}
                    ${data.location ? `<p style="font-size: 11px; margin: 5px 0;">${data.location}</p>` : ''}
                </div>

                <!-- Skills in Sidebar -->
                ${data.skills ? `
                    <div style="margin-bottom: 25px;">
                        <h3 style="color: #71338a; font-size: 14px; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 5px; margin-bottom: 10px;">
                            ${lang === 'ar' ? 'المهارات' : 'Skills'}
                        </h3>
                        <p style="font-size: 11px; line-height: 1.8;">${data.skills}</p>
                    </div>
                ` : ''}

                <!-- Languages in Sidebar -->
                ${data.languages ? `
                    <div>
                        <h3 style="color: #71338a; font-size: 14px; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 5px; margin-bottom: 10px;">
                            ${lang === 'ar' ? 'اللغات' : 'Languages'}
                        </h3>
                        <p style="font-size: 11px; line-height: 1.8;">${data.languages}</p>
                    </div>
                ` : ''}
            </div>

            <!-- Main Content -->
            <div style="padding: 30px 25px; background: white;">
                <h1 style="font-size: 26px; color: #333; margin: 0 0 5px;">${data.fullName || ''}</h1>
                <p style="font-size: 16px; color: #71338a; margin: 0 0 20px; font-weight: bold;">${data.jobTitle || ''}</p>

                <!-- Profile -->
                ${data.bio ? `
                    <div style="margin-bottom: 25px;">
                        <h3 style="color: #2c3e50; font-size: 14px; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 10px;">
                            ${lang === 'ar' ? 'النبذة التعريفية' : 'Profile Summary'}
                        </h3>
                        <p style="font-size: 12px; line-height: 1.6; color: #555;">${data.bio}</p>
                    </div>
                ` : ''}

                <!-- Experience -->
                ${data.experience && data.experience.length > 0 ? `
                    <div style="margin-bottom: 25px;">
                        <h3 style="color: #2c3e50; font-size: 14px; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px;">
                            ${lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'}
                        </h3>
                        ${data.experience.map(exp => `
                            <div style="margin-bottom: 20px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                    <strong style="font-size: 14px; color: #333;">${exp.title || ''}</strong>
                                    <span style="font-size: 11px; color: #888;">${exp.period || ''}</span>
                                </div>
                                <p style="font-size: 12px; color: #71338a; margin-bottom: 5px;">${exp.company || ''}</p>
                                <p style="font-size: 12px; line-height: 1.5; color: #555;">${exp.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                <!-- Education -->
                ${data.education && data.education.length > 0 ? `
                    <div>
                        <h3 style="color: #2c3e50; font-size: 14px; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px;">
                            ${lang === 'ar' ? 'التعليم' : 'Education'}
                        </h3>
                        ${data.education.map(edu => `
                            <div style="margin-bottom: 15px;">
                                <div style="display: flex; justify-content: space-between;">
                                    <strong style="font-size: 13px; color: #333;">${edu.degree || ''} ${edu.major ? 'في ' + edu.major : ''}</strong>
                                    <span style="font-size: 11px; color: #888;">${edu.year || ''}</span>
                                </div>
                                <p style="font-size: 12px; color: #666;">${edu.school || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

/**
 * Template 3: Professional
 * Top border accent with clean sections
 */
function renderProfessional(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-3" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: 'Segoe UI', sans-serif; padding: 40px;">
            <!-- Header with top border -->
            <div style="border-top: 5px solid #71338a; padding-top: 25px; margin-bottom: 30px;">
                <div style="display: flex; align-items: center; gap: 25px;">
                    ${data.avatar ? `<img src="${data.avatar}" style="width: 90px; height: 90px; border-radius: 50%; object-fit: cover;">` : ''}
                    <div>
                        <h1 style="margin: 0; font-size: 26px; color: #333;">${data.fullName || ''}</h1>
                        <p style="font-size: 15px; color: #71338a; margin: 5px 0;">${data.jobTitle || ''}</p>
                        <p style="font-size: 11px; color: #888;">
                            ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                        </p>
                    </div>
                </div>
            </div>

            <!-- Profile -->
            ${data.bio ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'النبذة التعريفية' : 'Profile Summary'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.6; color: #555;">${data.bio}</p>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 20px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <strong style="font-size: 14px; color: #333;">${exp.title || ''}</strong>
                                <span style="font-size: 11px; color: #888;">${exp.period || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #71338a; margin-bottom: 5px;">${exp.company || ''}</p>
                            <p style="font-size: 12px; line-height: 1.5; color: #555;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'التعليم' : 'Education'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 12px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="font-size: 13px;">${edu.degree || ''}</strong>
                                <span style="font-size: 11px; color: #888;">${edu.year || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #666;">${edu.school || ''} ${edu.major ? '- ' + edu.major : ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Skills & Languages in columns -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
                ${data.skills ? `
                    <div>
                        <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                            ${lang === 'ar' ? 'المهارات' : 'Skills'}
                        </h3>
                        <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.skills}</p>
                    </div>
                ` : ''}
                ${data.languages ? `
                    <div>
                        <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                            ${lang === 'ar' ? 'اللغات' : 'Languages'}
                        </h3>
                        <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.languages}</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

/**
 * Template 4: Executive
 * Left border accent for executive positions
 */
function renderExecutive(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-4" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: 'Segoe UI', sans-serif; padding: 40px;">
            <!-- Header with left border accent -->
            <div style="border-left: 8px solid #71338a; padding-left: 25px; margin-bottom: 30px;">
                <div style="display: flex; align-items: center; gap: 25px;">
                    ${data.avatar ? `<img src="${data.avatar}" style="width: 90px; height: 90px; border-radius: 50%; object-fit: cover;">` : ''}
                    <div>
                        <h1 style="margin: 0; font-size: 28px; color: #333;">${data.fullName || ''}</h1>
                        <p style="font-size: 16px; color: #71338a; margin: 5px 0;">${data.jobTitle || ''}</p>
                        <p style="font-size: 11px; color: #888;">
                            ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                        </p>
                    </div>
                </div>
            </div>

            <!-- Profile -->
            ${data.bio ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'النبذة التعريفية' : 'Profile Summary'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.6; color: #555;">${data.bio}</p>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 20px; padding-left: 15px; border-left: 3px solid #eee;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <strong style="font-size: 14px; color: #333;">${exp.title || ''}</strong>
                                <span style="font-size: 11px; color: #888;">${exp.period || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #71338a; margin-bottom: 5px;">${exp.company || ''}</p>
                            <p style="font-size: 12px; line-height: 1.5; color: #555;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'التعليم' : 'Education'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 12px; padding-left: 15px; border-left: 3px solid #eee;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="font-size: 13px;">${edu.degree || ''}</strong>
                                <span style="font-size: 11px; color: #888;">${edu.year || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #666;">${edu.school || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Skills & Languages -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
                ${data.skills ? `
                    <div>
                        <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px;">
                            ${lang === 'ar' ? 'المهارات' : 'Skills'}
                        </h3>
                        <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.skills}</p>
                    </div>
                ` : ''}
                ${data.languages ? `
                    <div>
                        <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px;">
                            ${lang === 'ar' ? 'اللغات' : 'Languages'}
                        </h3>
                        <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.languages}</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

/**
 * Template 5: Summary First
 * Profile summary prominently displayed at top
 */
function renderSummaryFirst(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-5" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: Arial, sans-serif; padding: 40px;">
            <!-- Header -->
            <div style="text-align: center; margin-bottom: 25px;">
                ${data.avatar ? `<img src="${data.avatar}" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; margin-bottom: 15px; border: 3px solid #71338a;">` : ''}
                <h1 style="margin: 10px 0 5px; font-size: 26px; color: #333;">${data.fullName || ''}</h1>
                <p style="font-size: 15px; color: #71338a; margin-bottom: 10px;">${data.jobTitle || ''}</p>
                <p style="font-size: 11px; color: #888;">
                    ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                </p>
            </div>

            <!-- Summary First - Prominent -->
            ${data.bio ? `
                <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 25px; border-left: 4px solid #71338a;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'نبذة تعريفية' : 'Profile Summary'}
                    </h3>
                    <p style="font-size: 13px; line-height: 1.7; color: #555;">${data.bio}</p>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 15px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 20px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                                <strong style="font-size: 14px; color: #333;">${exp.title || ''}</strong>
                                <span style="font-size: 11px; color: #888;">${exp.period || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #71338a; margin-bottom: 5px;">${exp.company || ''}</p>
                            <p style="font-size: 12px; line-height: 1.5; color: #555;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Skills inline -->
            ${data.skills ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'المهارات' : 'Skills'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.skills}</p>
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 15px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'التعليم' : 'Education'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 12px;">
                            <strong style="font-size: 13px;">${edu.degree || ''}</strong>
                            <span style="font-size: 11px; color: #888; margin-right: 10px;">${edu.year || ''}</span>
                            <p style="font-size: 12px; color: #666;">${edu.school || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Languages -->
            ${data.languages ? `
                <div>
                    <h3 style="font-size: 15px; color: #71338a; margin-bottom: 10px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'اللغات' : 'Languages'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.8; color: #555;">${data.languages}</p>
                </div>
            ` : ''}
        </div>
    `;
}

/**
 * Template 6: Technical
 * Skills-focused layout for technical professionals
 */
function renderTechnical(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-6" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: 'Consolas', 'Courier New', monospace; padding: 35px; font-size: 11px;">
            <!-- Header -->
            <div style="border-bottom: 2px solid #333; padding-bottom: 15px; margin-bottom: 20px;">
                <h1 style="margin: 0 0 5px; font-size: 22px; color: #333;">${data.fullName || ''}</h1>
                <p style="font-size: 14px; color: #71338a; margin-bottom: 8px;">${data.jobTitle || ''}</p>
                <p style="font-size: 10px; color: #888;">
                    ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                </p>
            </div>

            <!-- Technical Skills First -->
            ${data.skills ? `
                <div style="margin-bottom: 20px; background: #f5f5f5; padding: 15px; border-radius: 5px;">
                    <h3 style="font-size: 13px; color: #333; margin-bottom: 8px;">
                        <${lang === 'ar' ? 'المهارات التقنية' : 'Technical Skills'} />
                    </h3>
                    <p style="font-size: 11px; line-height: 1.8; color: #555;">${data.skills}</p>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 13px; color: #333; margin-bottom: 12px; border-bottom: 1px solid #ddd; padding-bottom: 5px;">
                        <${lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'} />
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 15px; padding-left: 10px; border-left: 2px solid #71338a;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${exp.title || ''}</strong>
                                <span style="color: #888;">${exp.period || ''}</span>
                            </div>
                            <p style="color: #71338a; margin: 3px 0;">${exp.company || ''}</p>
                            <p style="line-height: 1.5;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Projects/Tasks as code blocks -->
            ${data.description ? `
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 13px; color: #333; margin-bottom: 8px;">
                        <${lang === 'ar' ? 'المشاريع' : 'Projects'} />
                    </h3>
                    <div style="background: #1e1e1e; color: #d4d4d4; padding: 15px; border-radius: 5px; font-family: monospace;">
                        <pre style="margin: 0; white-space: pre-wrap;">${data.description}</pre>
                    </div>
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 20px;">
                    <h3 style="font-size: 13px; color: #333; margin-bottom: 12px; border-bottom: 1px solid #ddd; padding-bottom: 5px;">
                        <${lang === 'ar' ? 'التعليم' : 'Education'} />
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 10px;">
                            <strong>${edu.degree || ''}</strong>
                            <span style="color: #888; margin-right: 10px;">| ${edu.year || ''}</span>
                            <p style="color: #666;">${edu.school || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Languages -->
            ${data.languages ? `
                <div>
                    <h3 style="font-size: 13px; color: #333; margin-bottom: 8px;">
                        <${lang === 'ar' ? 'اللغات' : 'Languages'} />
                    </h3>
                    <p style="font-size: 11px; line-height: 1.8;">${data.languages}</p>
                </div>
            ` : ''}
        </div>
    `;
}

/**
 * Template 7: Bilingual
 * Optimized for Arabic/English bilingual CVs
 */
function renderBilingual(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-7" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: 'Cairo', 'Segoe UI', sans-serif; padding: 35px;">
            <!-- Bilingual Header -->
            <div style="text-align: center; border-bottom: 3px solid #71338a; padding-bottom: 20px; margin-bottom: 25px;">
                ${data.avatar ? `<img src="${data.avatar}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; margin-bottom: 15px;">` : ''}
                <h1 style="margin: 10px 0; font-size: 24px; color: #333;">${data.fullName || ''}</h1>
                <p style="font-size: 14px; color: #71338a; margin-bottom: 5px;">${data.jobTitle || ''}</p>
                <p style="font-size: 11px; color: #888;">
                    ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                </p>
            </div>

            <!-- Bilingual Profile -->
            ${data.bio ? `
                <div style="margin-bottom: 25px; display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div>
                        <h3 style="font-size: 14px; color: #71338a; margin-bottom: 8px;">${lang === 'ar' ? 'النبذة التعريفية' : 'Profile Summary'}</h3>
                        <p style="font-size: 12px; line-height: 1.6;">${data.bio}</p>
                    </div>
                    <div>
                        <h3 style="font-size: 14px; color: #71338a; margin-bottom: 8px;">${lang === 'ar' ? 'Profile Summary' : 'النبذة التعريفية'}</h3>
                        <p style="font-size: 12px; line-height: 1.6;">${data.bioEn || data.bio}</p>
                    </div>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 14px; color: #71338a; margin-bottom: 15px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'الخبرة العملية / Work Experience' : 'Work Experience / الخبرة العملية'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="font-size: 13px;">${exp.title || ''}</strong>
                                <span style="font-size: 11px; color: #888;">${exp.period || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #71338a;">${exp.company || ''}</p>
                            <p style="font-size: 12px; line-height: 1.5;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 14px; color: #71338a; margin-bottom: 15px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'التعليم / Education' : 'Education / التعليم'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 10px;">
                            <strong style="font-size: 13px;">${edu.degree || ''}</strong>
                            <span style="font-size: 11px; color: #888;">${edu.year || ''}</span>
                            <p style="font-size: 12px; color: #666;">${edu.school || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Skills -->
            ${data.skills ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 14px; color: #71338a; margin-bottom: 10px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'المهارات / Skills' : 'Skills / المهارات'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.8;">${data.skills}</p>
                </div>
            ` : ''}

            <!-- Languages -->
            ${data.languages ? `
                <div>
                    <h3 style="font-size: 14px; color: #71338a; margin-bottom: 10px; border-bottom: 2px solid #71338a; padding-bottom: 5px;">
                        ${lang === 'ar' ? 'اللغات / Languages' : 'Languages / اللغات'}
                    </h3>
                    <p style="font-size: 12px; line-height: 1.8;">${data.languages}</p>
                </div>
            ` : ''}
        </div>
    `;
}

/**
 * Template 8: Creative
 * Modern creative layout for design professionals
 */
function renderCreative(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-8" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: 'Montserrat', sans-serif; padding: 40px;">
            <!-- Creative Header -->
            <div style="display: flex; align-items: center; gap: 30px; margin-bottom: 35px; padding: 25px; background: linear-gradient(135deg, #71338a 0%, #9b59b6 100%); border-radius: 15px; color: white;">
                ${data.avatar ? `<img src="${data.avatar}" style="width: 120px; height: 120px; border-radius: 15px; object-fit: cover; border: 4px solid rgba(255,255,255,0.3);">` : ''}
                <div style="flex: 1;">
                    <h1 style="margin: 0; font-size: 28px; color: white;">${data.fullName || ''}</h1>
                    <p style="font-size: 16px; margin: 5px 0 10px; opacity: 0.9;">${data.jobTitle || ''}</p>
                    <p style="font-size: 12px; opacity: 0.8;">
                        ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                    </p>
                </div>
            </div>

            <!-- Profile -->
            ${data.bio ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 16px; color: #71338a; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'نبذة عني' : 'About Me'}
                    </h3>
                    <p style="font-size: 13px; line-height: 1.7; color: #555;">${data.bio}</p>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 16px; color: #71338a; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'الخبرة' : 'Experience'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 20px; padding: 15px; background: #f8f9fa; border-radius: 10px; border-right: 4px solid #71338a;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <strong style="font-size: 14px;">${exp.title || ''}</strong>
                                <span style="font-size: 11px; color: #888;">${exp.period || ''}</span>
                            </div>
                            <p style="font-size: 12px; color: #71338a; margin-bottom: 8px;">${exp.company || ''}</p>
                            <p style="font-size: 12px; line-height: 1.5; color: #555;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Skills as tags -->
            ${data.skills ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 16px; color: #71338a; margin-bottom: 12px;">
                        ${lang === 'ar' ? 'المهارات' : 'Skills'}
                    </h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        ${data.skills.split(',').map(skill => `
                            <span style="background: rgba(113, 51, 138, 0.1); color: #71338a; padding: 6px 15px; border-radius: 20px; font-size: 12px; font-weight: 600;">
                                ${skill.trim()}
                            </span>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 16px; color: #71338a; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'التعليم' : 'Education'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 12px;">
                            <strong style="font-size: 13px;">${edu.degree || ''}</strong>
                            <span style="font-size: 11px; color: #888; margin-right: 10px;">${edu.year || ''}</span>
                            <p style="font-size: 12px; color: #666;">${edu.school || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Languages -->
            ${data.languages ? `
                <div>
                    <h3 style="font-size: 16px; color: #71338a; margin-bottom: 10px;">
                        ${lang === 'ar' ? 'اللغات' : 'Languages'}
                    </h3>
                    <p style="font-size: 13px; line-height: 1.8;">${data.languages}</p>
                </div>
            ` : ''}
        </div>
    `;
}

/**
 * Template 9: Minimalist
 * Ultra-clean minimalist design
 */
function renderMinimalist(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-9" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding: 50px 40px; max-width: 700px; margin: 0 auto;">
            <!-- Minimal Header -->
            <div style="margin-bottom: 40px;">
                <h1 style="margin: 0 0 5px; font-size: 32px; font-weight: 300; color: #000; letter-spacing: -1px;">${data.fullName || ''}</h1>
                <p style="font-size: 14px; color: #666; margin-bottom: 10px;">${data.jobTitle || ''}</p>
                <p style="font-size: 11px; color: #999;">
                    ${[data.email, data.phone, data.location].filter(Boolean).join(' · ')}
                </p>
            </div>

            <!-- Profile -->
            ${data.bio ? `
                <div style="margin-bottom: 35px;">
                    <p style="font-size: 14px; line-height: 1.8; color: #555;">${data.bio}</p>
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 35px;">
                    <h3 style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: #999; margin-bottom: 20px;">
                        ${lang === 'ar' ? 'الخبرة' : 'Experience'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 25px;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <strong style="font-size: 15px; font-weight: 500;">${exp.title || ''}</strong>
                                <span style="font-size: 12px; color: #999;">${exp.period || ''}</span>
                            </div>
                            <p style="font-size: 13px; color: #666; margin-bottom: 5px;">${exp.company || ''}</p>
                            <p style="font-size: 13px; line-height: 1.6; color: #555;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Education -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 35px;">
                    <h3 style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: #999; margin-bottom: 20px;">
                        ${lang === 'ar' ? 'التعليم' : 'Education'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong style="font-weight: 500;">${edu.degree || ''}</strong>
                                <span style="font-size: 12px; color: #999;">${edu.year || ''}</span>
                            </div>
                            <p style="font-size: 13px; color: #666;">${edu.school || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Skills -->
            ${data.skills ? `
                <div style="margin-bottom: 35px;">
                    <h3 style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: #999; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'المهارات' : 'Skills'}
                    </h3>
                    <p style="font-size: 13px; line-height: 1.8; color: #555;">${data.skills}</p>
                </div>
            ` : ''}

            <!-- Languages -->
            ${data.languages ? `
                <div>
                    <h3 style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: #999; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'اللغات' : 'Languages'}
                    </h3>
                    <p style="font-size: 13px; line-height: 1.8; color: #555;">${data.languages}</p>
                </div>
            ` : ''}
        </div>
    `;
}

/**
 * Template 10: Academic
 * Detailed layout for academic and research positions
 */
function renderAcademic(data, lang = 'ar') {
    const isRTL = lang === 'ar';
    return `
        <div class="ats-template ats-template-10" dir="${isRTL ? 'rtl' : 'ltr'}" style="font-family: 'Times New Roman', serif; padding: 40px; font-size: 12px;">
            <!-- Academic Header -->
            <div style="text-align: center; margin-bottom: 25px; border-bottom: 2px solid #000; padding-bottom: 15px;">
                <h1 style="margin: 0 0 5px; font-size: 22px; font-weight: bold;">${data.fullName || ''}</h1>
                <p style="font-size: 14px; font-style: italic; margin-bottom: 8px;">${data.jobTitle || ''}</p>
                <p style="font-size: 11px; color: #555;">
                    ${[data.email, data.phone, data.location].filter(Boolean).join(' | ')}
                </p>
            </div>

            <!-- Education First for Academic -->
            ${data.education && data.education.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 14px; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 5px; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'التعليم' : 'Education'}
                    </h3>
                    ${data.education.map(edu => `
                        <div style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${edu.degree || ''} ${edu.major ? 'in ' + edu.major : ''}</strong>
                                <span>${edu.year || ''}</span>
                            </div>
                            <p style="font-style: italic;">${edu.school || ''}${edu.location ? ', ' + edu.location : ''}</p>
                            ${edu.gpa ? `<p style="font-size: 11px;">GPA: ${edu.gpa}</p>` : ''}
                            ${edu.description ? `<p style="margin-top: 5px;">${edu.description}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Experience -->
            ${data.experience && data.experience.length > 0 ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 14px; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 5px; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'}
                    </h3>
                    ${data.experience.map(exp => `
                        <div style="margin-bottom: 15px;">
                            <div style="display: flex; justify-content: space-between;">
                                <strong>${exp.title || ''}</strong>
                                <span>${exp.period || ''}</span>
                            </div>
                            <p style="font-style: italic;">${exp.company || ''}${exp.location ? ', ' + exp.location : ''}</p>
                            <p style="margin-top: 5px;">${exp.description || ''}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Publications (using bio field as placeholder) -->
            ${data.bio ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 14px; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 5px; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'المنشورات والبحث' : 'Publications & Research'}
                    </h3>
                    <p>${data.bio}</p>
                </div>
            ` : ''}

            <!-- Skills -->
            ${data.skills ? `
                <div style="margin-bottom: 25px;">
                    <h3 style="font-size: 14px; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 5px; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'المهارات' : 'Skills'}
                    </h3>
                    <p>${data.skills}</p>
                </div>
            ` : ''}

            <!-- Languages -->
            ${data.languages ? `
                <div>
                    <h3 style="font-size: 14px; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 5px; margin-bottom: 15px;">
                        ${lang === 'ar' ? 'اللغات' : 'Languages'}
                    </h3>
                    <p>${data.languages}</p>
                </div>
            ` : ''}
        </div>
    `;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CVTemplates };
}