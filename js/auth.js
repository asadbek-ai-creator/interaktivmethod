// ============================================
// 4+1 FORMULA - AUTHENTICATION
// ============================================

// Demo users (FOR PROTOTYPE ONLY - NOT SECURE!)
const DEMO_USERS = [
    { username: 'teacher1', password: 'demo123', role: 'teacher', name: 'Karimov Abdulla' },
    { username: 'student1', password: 'demo123', role: 'student', name: 'Aliyeva Nodira' },
    { username: 'student2', password: 'demo123', role: 'student', name: 'Rahimov Jasur' }
];

// Current selected role
let selectedRole = 'teacher';

// DOM Elements
const tabButtons = document.querySelectorAll('.tab-btn');
const loginForm = document.getElementById('login-form');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
    setupForm();
});

// Setup tabs
function setupTabs() {
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabButtons.forEach(b => b.classList.remove('active'));

            // Add active class to clicked
            btn.classList.add('active');

            // Update selected role
            selectedRole = btn.dataset.role;
        });
    });
}

// Setup form
function setupForm() {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });
}

// Handle login
function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Validation
    if (!username || !password) {
        showToast('Foydalanuvchi nomi va parolni kiriting', 'error');
        return;
    }

    // Check credentials (DEMO ONLY!)
    const user = DEMO_USERS.find(u =>
        u.username === username &&
        u.password === password &&
        u.role === selectedRole
    );

    if (!user) {
        showToast('Noto\'g\'ri foydalanuvchi nomi yoki parol', 'error');
        // Shake animation
        loginForm.classList.add('shake');
        setTimeout(() => loginForm.classList.remove('shake'), 500);
        return;
    }

    // Create session
    const session = {
        id: Date.now(),
        username: user.username,
        name: user.name,
        role: user.role,
        loginTime: new Date().toISOString()
    };

    // Save to localStorage (NOT SECURE - DEMO ONLY!)
    localStorage.setItem('currentUser', JSON.stringify(session));
    localStorage.setItem('isAuthenticated', 'true');

    // Show success message
    showToast(`Xush kelibsiz, ${user.name}!`, 'success');

    // Redirect after 1 second
    setTimeout(() => {
        if (user.role === 'teacher') {
            window.location.href = './pages/teacher/dashboard.html';
        } else if (user.username === 'student2') {
            window.location.href = './pages/student2/index.html';
        } else {
            window.location.href = './pages/student/dashboard.html';
        }
    }, 1000);
}

// Logout function
function logout() {
    localStorage.clear();
    showToast('Tizimdan chiqdingiz', 'info');
    setTimeout(() => {
        window.location.href = '../../login.html';
    }, 1000);
}

// Check authentication
function checkAuth() {
    return localStorage.getItem('isAuthenticated') === 'true';
}

// Get current user
function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

// Require authentication
function requireAuth() {
    if (!checkAuth()) {
        window.location.href = '../../login.html';
    }
}

// Toast notification
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast') || createToastElement();

    // Set class based on type
    toast.className = `toast toast-${type}`;

    // Set icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
    `;

    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);

    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Create toast element if doesn't exist
function createToastElement() {
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
    return toast;
}

// Password strength validation
function validatePassword(password) {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const errors = [];

    if (password.length < minLength) {
        errors.push(`Kamida ${minLength} ta belgi bo'lishi kerak`);
    }
    if (!hasUpperCase) {
        errors.push('Kamida 1 ta katta harf kerak');
    }
    if (!hasLowerCase) {
        errors.push('Kamida 1 ta kichik harf kerak');
    }
    if (!hasNumbers) {
        errors.push('Kamida 1 ta raqam kerak');
    }
    if (!hasSpecialChar) {
        errors.push('Kamida 1 ta maxsus belgi kerak');
    }

    return {
        isValid: errors.length === 0,
        errors: errors,
        strength: calculatePasswordStrength(password)
    };
}

// Calculate password strength
function calculatePasswordStrength(password) {
    let strength = 0;

    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/\d/.test(password)) strength += 15;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 10;

    return Math.min(strength, 100);
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        login: handleLogin,
        logout,
        checkAuth,
        getCurrentUser,
        requireAuth,
        showToast
    };
}
