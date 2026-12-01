/**
 * Are You Agency - Role-Based Access Control (RBAC) System
 * Module 3: Advanced RBAC Admin Dashboard
 * 
 * Role Hierarchy:
 * - Super Admin: Master access, can create/manage all other admins
 * - Administrative Manager: High-level supervisor, assists Super Admin
 * - Department Admins: Specialized access (Academy, Accounting, Consultations)
 * - CV Specialist: Can manage CV templates and user CVs
 * - Consultant: Can manage consultations
 * - User: Regular user access
 */

const RBAC = {
    // Role hierarchy definition (who can manage whom)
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
    
    // Detailed permissions for each role
    permissions: {
        // Super Admin has all permissions
        super_admin: ['*'],
        
        // Administrative Manager - assists Super Admin
        admin_manager: [
            'dashboard.view',
            'users.view',
            'users.edit',
            'stats.view',
            'pricing.view',
            'pricing.manage',
            'ads.manage',
            'reports.view'
        ],
        
        // Academy Department Admin
        academy_admin: [
            'dashboard.view',
            'academy.manage',
            'courses.view',
            'courses.create',
            'courses.edit',
            'courses.delete',
            'students.view',
            'stats.academy'
        ],
        
        // Accounting Department Admin
        accounting_admin: [
            'dashboard.view',
            'orders.view',
            'payments.view',
            'reports.view',
            'reports.export',
            'stats.accounting'
        ],
        
        // Consultations Department Admin
        consultant_admin: [
            'dashboard.view',
            'consultations.view',
            'consultations.manage',
            'consultants.manage',
            'consultants.create',
            'stats.consultations'
        ],
        
        // CV Specialist - manages CV templates and user CVs
        cv_specialist: [
            'dashboard.view',
            'cv.view',
            'cv.edit',
            'templates.view',
            'templates.manage',
            'templates.create',
            'templates.edit'
        ],
        
        // Consultant - provides consultations
        consultant: [
            'consultations.view',
            'consultations.accept',
            'consultations.complete',
            'my_schedule.view',
            'my_schedule.edit'
        ],
        
        // Regular User
        user: [
            'profile.view',
            'profile.edit',
            'cv.create',
            'cv.view',
            'cv.edit',
            'consultations.book',
            'courses.enroll'
        ]
    },
    
    // Department-specific permissions
    departmentPermissions: {
        academy: ['academy.manage', 'courses.view', 'courses.create', 'courses.edit', 'courses.delete', 'students.view'],
        accounting: ['orders.view', 'payments.view', 'reports.view', 'reports.export'],
        consultations: ['consultations.view', 'consultations.manage', 'consultants.manage']
    },
    
    /**
     * Check if a user has a specific permission
     * @param {string} userRole - The user's role
     * @param {string} permission - The permission to check
     * @returns {boolean} True if user has the permission
     */
    hasPermission(userRole, permission) {
        if (!userRole || !permission) return false;
        
        const userPermissions = this.permissions[userRole];
        if (!userPermissions) return false;
        
        // Super admin has all permissions
        if (userPermissions.includes('*')) return true;
        
        return userPermissions.includes(permission);
    },
    
    /**
     * Check if a user can manage another role
     * @param {string} managerRole - The manager's role
     * @param {string} targetRole - The target role to manage
     * @returns {boolean} True if manager can manage the target role
     */
    canManageRole(managerRole, targetRole) {
        if (!managerRole || !targetRole) return false;
        if (managerRole === targetRole) return false; // Can't manage same role
        
        const manageableRoles = this.hierarchy[managerRole];
        return manageableRoles ? manageableRoles.includes(targetRole) : false;
    },
    
    /**
     * Get all roles that a given role can manage
     * @param {string} role - The role to check
     * @returns {string[]} Array of manageable role names
     */
    getManageableRoles(role) {
        return this.hierarchy[role] || [];
    },
    
    /**
     * Check if a user can access a specific page/feature
     * @param {string} userRole - The user's role
     * @param {string} feature - The feature/page identifier
     * @returns {boolean} True if user can access the feature
     */
    canAccess(userRole, feature) {
        // Map features to required permissions
        const featurePermissions = {
            'admin-dashboard': 'dashboard.view',
            'admin-users': 'users.view',
            'admin-pricing': 'pricing.view',
            'admin-ads': 'ads.manage',
            'admin-academy': 'academy.manage',
            'admin-accounting': 'orders.view',
            'admin-consultations': 'consultations.view',
            'admin-cv-templates': 'templates.manage'
        };
        
        const requiredPermission = featurePermissions[feature];
        if (!requiredPermission) return false;
        
        return this.hasPermission(userRole, requiredPermission);
    },
    
    /**
     * Get user's role display name
     * @param {string} role - The role identifier
     * @returns {object} Object with Arabic and English names
     */
    getRoleDisplayName(role) {
        const names = {
            super_admin: { ar: 'المدير العام', en: 'Super Admin' },
            admin_manager: { ar: 'المدير الإداري', en: 'Administrative Manager' },
            academy_admin: { ar: 'مدير الأكاديمية', en: 'Academy Admin' },
            accounting_admin: { ar: 'مدير الحسابات', en: 'Accounting Admin' },
            consultant_admin: { ar: 'مدير الاستشارات', en: 'Consultations Admin' },
            cv_specialist: { ar: 'متخصص السيرات', en: 'CV Specialist' },
            consultant: { ar: 'مستشار', en: 'Consultant' },
            user: { ar: 'مستخدم', en: 'User' }
        };
        
        return names[role] || { ar: role, en: role };
    },
    
    /**
     * Get all roles with their display names
     * @returns {object[]} Array of role objects
     */
    getAllRoles() {
        return Object.keys(this.hierarchy).map(role => ({
            id: role,
            name: this.getRoleDisplayName(role),
            canManage: this.getManageableRoles(role)
        }));
    },
    
    /**
     * Validate if a role assignment is allowed
     * @param {string} assignerRole - The role of the person assigning
     * @param {string} newRole - The role being assigned
     * @returns {object} Validation result with success and message
     */
    validateRoleAssignment(assignerRole, newRole) {
        if (!assignerRole || !newRole) {
            return { success: false, message: 'Invalid role parameters' };
        }
        
        if (!this.hierarchy[assignerRole]) {
            return { success: false, message: 'Invalid assigner role' };
        }
        
        if (!this.hierarchy[newRole] && newRole !== 'user') {
            return { success: false, message: 'Invalid target role' };
        }
        
        if (!this.canManageRole(assignerRole, newRole)) {
            return { success: false, message: 'You do not have permission to assign this role' };
        }
        
        return { success: true, message: 'Role assignment is valid' };
    },
    
    /**
     * Get department-specific admin roles
     * @returns {string[]} Array of department admin role names
     */
    getDepartmentAdminRoles() {
        return ['academy_admin', 'accounting_admin', 'consultant_admin'];
    },
    
    /**
     * Check if a role is a department admin
     * @param {string} role - The role to check
     * @returns {boolean} True if role is a department admin
     */
    isDepartmentAdmin(role) {
        return this.getDepartmentAdminRoles().includes(role);
    },
    
    /**
     * Get the department for a department admin role
     * @param {string} role - The department admin role
     * @returns {string|null} Department name or null if not a department admin
     */
    getDepartmentForRole(role) {
        const departmentMap = {
            academy_admin: 'academy',
            accounting_admin: 'accounting',
            consultant_admin: 'consultations'
        };
        
        return departmentMap[role] || null;
    },
    
    /**
     * Filter menu items based on user role
     * @param {string} userRole - The user's role
     * @param {object[]} menuItems - Array of menu item objects
     * @returns {object[]} Filtered menu items
     */
    filterMenuByRole(userRole, menuItems) {
        return menuItems.filter(item => {
            if (!item.permission) return true; // No permission requirement
            return this.hasPermission(userRole, item.permission);
        });
    },
    
    /**
     * Check if user can perform action on target user
     * @param {string} actorRole - The role of the user performing the action
     * @param {string} targetRole - The role of the target user
     * @param {string} action - The action being performed
     * @returns {boolean} True if action is allowed
     */
    canPerformActionOnUser(actorRole, targetRole, action) {
        // Super admin can do anything
        if (actorRole === 'super_admin') return true;
        
        // Can only act on users with lower roles
        if (!this.canManageRole(actorRole, targetRole)) {
            return false;
        }
        
        // Check specific action permissions
        const actionPermissions = {
            'view': 'users.view',
            'edit': 'users.edit',
            'delete': 'users.delete',
            'promote': 'users.edit',
            'demote': 'users.edit'
        };
        
        const requiredPermission = actionPermissions[action];
        if (!requiredPermission) return false;
        
        return this.hasPermission(actorRole, requiredPermission);
    }
};

/**
 * Check if current user has permission (helper for UI)
 * @param {string} permission - The permission to check
 * @returns {boolean} True if current user has permission
 */
function checkPermission(permission) {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user || !user.role) return false;
        return RBAC.hasPermission(user.role, permission);
    } catch (e) {
        return false;
    }
}

/**
 * Show/hide elements based on user role
 * @param {string} permission - Required permission to show element
 * @param {string} elementId - Element ID to show/hide
 */
function showIfPermitted(permission, elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = checkPermission(permission) ? '' : 'none';
    }
}

/**
 * Show/hide elements based on user role (class-based)
 * @param {string} permission - Required permission to show element
 * @param {string} className - Class name to show/hide
 */
function showIfPermittedClass(permission, className) {
    const elements = document.querySelectorAll('.' + className);
    elements.forEach(el => {
        el.style.display = checkPermission(permission) ? '' : 'none';
    });
}

// Initialize RBAC UI elements when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Show/hide elements with data-permission attribute
    document.querySelectorAll('[data-permission]').forEach(el => {
        const permission = el.getAttribute('data-permission');
        if (!checkPermission(permission)) {
            el.style.display = 'none';
        }
    });
    
    // Show/hide elements with permission-required class
    document.querySelectorAll('.admin-only, .consultant-only, .specialist-only').forEach(el => {
        const roleMap = {
            'admin-only': 'users.view',
            'consultant-only': 'consultations.view',
            'specialist-only': 'templates.manage'
        };
        
        for (const [className, permission] of Object.entries(roleMap)) {
            if (el.classList.contains(className)) {
                if (!checkPermission(permission)) {
                    el.style.display = 'none';
                }
            }
        }
    });
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RBAC, checkPermission, showIfPermitted };
}