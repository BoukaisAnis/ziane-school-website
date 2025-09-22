// DOM Elements
const authTabs = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');
const roleOptions = document.querySelectorAll('.role-option');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginMessage = document.getElementById('loginMessage');
const signupMessage = document.getElementById('signupMessage');
const signupRoleInput = document.getElementById('signupRole');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');

// Tab switching functionality
authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.getAttribute('data-tab');
        
        // Update active tab
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Show corresponding form
        authForms.forEach(form => {
            form.classList.remove('active');
            if (form.id === `${tabName}Form`) {
                form.classList.add('active');
            }
        });
        
        // Clear messages
        loginMessage.textContent = '';
        loginMessage.className = 'message';
        signupMessage.textContent = '';
        signupMessage.className = 'message';
    });
});

// Role selection functionality
roleOptions.forEach(option => {
    option.addEventListener('click', () => {
        roleOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        signupRoleInput.value = option.getAttribute('data-role');
    });
});

// Header buttons to scroll to auth section
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.auth-tab[data-tab="login"]').click();
    document.getElementById('auth').scrollIntoView({ behavior: 'smooth' });
});

signupBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('.auth-tab[data-tab="signup"]').click();
    document.getElementById('auth').scrollIntoView({ behavior: 'smooth' });
});

// Initialize backend simulation
initializeBackend();

// Login form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const role = document.getElementById('loginRole').value;
    
    // Simple validation
    if (!email || !password || !role) {
        showMessage(loginMessage, 'Please fill in all fields', 'error');
        return;
    }
    
    // Authenticate user
    const user = authenticateUser(email, password, role);
    
    if (user) {
        showMessage(loginMessage, 'Login successful! Redirecting...', 'success');
        // Store current user in session
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        // Redirect based on role
        setTimeout(() => {
            redirectToDashboard(user.role);
        }, 1000);
    } else {
        showMessage(loginMessage, 'Invalid credentials or role mismatch', 'error');
    }
});

// Signup form submission
signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const role = signupRoleInput.value;
    
    // Simple validation
    if (!name || !email || !password || !role) {
        showMessage(signupMessage, 'Please fill in all fields and select a role', 'error');
        return;
    }
    
    // Check if user already exists
    if (getUserByEmail(email)) {
        showMessage(signupMessage, 'User with this email already exists', 'error');
        return;
    }
    
    // Create new user
    const newUser = createUser(name, email, password, role);
    
    if (newUser) {
        showMessage(signupMessage, 'Account created successfully! You can now login.', 'success');
        // Clear form
        signupForm.reset();
        roleOptions.forEach(opt => opt.classList.remove('selected'));
        signupRoleInput.value = '';
        
        // Switch to login tab after a delay
        setTimeout(() => {
            document.querySelector('.auth-tab[data-tab="login"]').click();
        }, 1500);
    } else {
        showMessage(signupMessage, 'Error creating account. Please try again.', 'error');
    }
});

// Helper function to show messages
function showMessage(element, text, type) {
    element.textContent = text;
    element.className = `message ${type}`;
}

// Backend simulation functions
function initializeBackend() {
    // Check if users exist in localStorage, if not, create default ones
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            { id: 1, name: 'Admin User', email: 'admin@zianeschool.com', password: 'admin123', role: 'admin' },
            { id: 2, name: 'Teacher User', email: 'teacher@zianeschool.com', password: 'teacher123', role: 'teacher' },
            { id: 3, name: 'Student User', email: 'student@zianeschool.com', password: 'student123', role: 'student' }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    
    // Initialize students array if not exists
    if (!localStorage.getItem('students')) {
        localStorage.setItem('students', JSON.stringify([]));
    }
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function getUserByEmail(email) {
    const users = getUsers();
    return users.find(user => user.email === email);
}

function authenticateUser(email, password, role) {
    const users = getUsers();
    return users.find(user => 
        user.email === email && 
        user.password === password && 
        user.role === role
    );
}

function createUser(name, email, password, role) {
    const users = getUsers();
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        password,
        role
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
}

function redirectToDashboard(role) {
    // Redirect to appropriate dashboard
    switch(role) {
        case 'admin':
            window.location.href = 'admin-dashboard.html';
            break;
        case 'teacher':
            window.location.href = 'teacher-dashboard.html';
            break;
        case 'student':
            window.location.href = 'student-dashboard.html';
            break;
    }
}