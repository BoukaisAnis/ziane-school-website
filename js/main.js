// js/main.js - Common functionality across all pages

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
});

function checkAuthentication() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const currentPage = window.location.pathname.split('/').pop();
    
    // Pages that require authentication
    const protectedPages = ['admin-dashboard.html', 'teacher-dashboard.html', 'student-dashboard.html'];
    
    if (protectedPages.includes(currentPage) && !currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Redirect authenticated users away from login page
    if (currentPage === 'index.html' && currentUser) {
        redirectToDashboard(currentUser.role);
    }
}

function redirectToDashboard(role) {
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

// Common logout function
function setupLogout() {
    const logoutButtons = document.querySelectorAll('[id$="Logout"]');
    logoutButtons.forEach(button => {
        button.addEventListener('click', function() {
            sessionStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    });
}