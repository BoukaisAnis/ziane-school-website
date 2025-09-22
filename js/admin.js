// Admin Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in and is an admin
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (!currentUser || currentUser.role !== 'admin') {
        // Redirect to login if not authenticated or not an admin
        window.location.href = 'index.html';
        return;
    }
    
    // Set user name in header
    document.getElementById('adminUserName').textContent = currentUser.name;
    
    // Setup dashboard functionality
    setupDashboardTabs();
    setupModals();
    populateSampleData();
    setupLogout();
});

function setupDashboardTabs() {
    // Admin dashboard tabs
    const adminTabs = document.querySelectorAll('.nav-tab');
    adminTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab
            adminTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabName + 'Tab').classList.add('active');
        });
    });
}

function setupModals() {
    // Add Student Modal
    const addStudentBtn = document.getElementById('addStudentBtn');
    const addStudentModal = document.getElementById('addStudentModal');
    const closeModal = document.querySelector('.close');
    const cancelStudentBtn = document.getElementById('cancelStudentBtn');
    
    if (addStudentBtn) {
        addStudentBtn.addEventListener('click', function() {
            addStudentModal.style.display = 'block';
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            addStudentModal.style.display = 'none';
        });
    }
    
    if (cancelStudentBtn) {
        cancelStudentBtn.addEventListener('click', function() {
            addStudentModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === addStudentModal) {
            addStudentModal.style.display = 'none';
        }
    });
    
    // Form submissions
    const addStudentForm = document.getElementById('addStudentForm');
    if (addStudentForm) {
        addStudentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Student added successfully!');
            addStudentModal.style.display = 'none';
            this.reset();
            // In a real app, you would update the table here
        });
    }
}

function populateSampleData() {
    // Sample student data for admin dashboard
    const sampleStudents = [
        { id: 1001, name: 'Ahmed Ziane', email: 'ahmed@example.com', class: 'Class 1', status: 'Active' },
        { id: 1002, name: 'Fatima Alami', email: 'fatima@example.com', class: 'Class 2', status: 'Active' },
        { id: 1003, name: 'Youssef Benani', email: 'youssef@example.com', class: 'Class 3', status: 'Active' },
        { id: 1004, name: 'Lina Toumi', email: 'lina@example.com', class: 'Class 1', status: 'Pending' },
        { id: 1005, name: 'Karim El Mansouri', email: 'karim@example.com', class: 'Class 2', status: 'Active' }
    ];
    
    // Sample teacher data
    const sampleTeachers = [
        { id: 2001, name: 'Dr. Hassan Ali', email: 'hassan@zianeschool.com', subject: 'Mathematics', classes: 'Class 1, Class 2' },
        { id: 2002, name: 'Ms. Amina Bennis', email: 'amina@zianeschool.com', subject: 'Science', classes: 'Class 2, Class 3' },
        { id: 2003, name: 'Mr. Omar Chraibi', email: 'omar@zianeschool.com', subject: 'English', classes: 'Class 1, Class 3' }
    ];
    
    // Populate admin student table
    const adminTableBody = document.getElementById('studentsTableBody');
    if (adminTableBody) {
        adminTableBody.innerHTML = '';
        sampleStudents.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.class}</td>
                <td><span class="status-badge ${student.status.toLowerCase()}">${student.status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-primary btn-sm">Edit</button>
                        <button class="btn btn-outline btn-sm">View</button>
                    </div>
                </td>
            `;
            adminTableBody.appendChild(row);
        });
    }
    
    // Populate teacher table
    const teacherTableBody = document.getElementById('teachersTableBody');
    if (teacherTableBody) {
        teacherTableBody.innerHTML = '';
        sampleTeachers.forEach(teacher => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${teacher.id}</td>
                <td>${teacher.name}</td>
                <td>${teacher.email}</td>
                <td>${teacher.subject}</td>
                <td>${teacher.classes}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-primary btn-sm">Edit</button>
                        <button class="btn btn-outline btn-sm">View</button>
                    </div>
                </td>
            `;
            teacherTableBody.appendChild(row);
        });
    }
}

function setupLogout() {
    document.getElementById('adminLogout').addEventListener('click', function() {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
}