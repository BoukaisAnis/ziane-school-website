// Teacher Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in and is a teacher
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (!currentUser || currentUser.role !== 'teacher') {
        // Redirect to login if not authenticated or not a teacher
        window.location.href = 'index.html';
        return;
    }
    
    // Set user name in header
    document.getElementById('teacherUserName').textContent = currentUser.name;
    document.getElementById('teacherWelcomeName').textContent = currentUser.name;
    
    // Set current date
    const now = new Date();
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Setup dashboard functionality
    setupDashboardTabs();
    setupModals();
    populateSampleData();
    setupLogout();
    initializeCalendar();
});

function setupDashboardTabs() {
    // Teacher dashboard tabs
    const teacherTabs = document.querySelectorAll('.nav-tab');
    teacherTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab
            teacherTabs.forEach(t => t.classList.remove('active'));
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
    // Mark Attendance Modal
    const markAttendanceBtn = document.getElementById('markAttendanceBtn');
    const attendanceModal = document.getElementById('attendanceModal');
    const closeModal = document.querySelector('.close');
    const cancelAttendanceBtn = document.getElementById('cancelAttendance');
    
    if (markAttendanceBtn) {
        markAttendanceBtn.addEventListener('click', function() {
            // Set today's date in modal
            const today = new Date();
            document.getElementById('attendanceDate').textContent = today.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
            
            // Populate attendance list
            populateAttendanceList();
            
            attendanceModal.style.display = 'block';
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            attendanceModal.style.display = 'none';
        });
    }
    
    if (cancelAttendanceBtn) {
        cancelAttendanceBtn.addEventListener('click', function() {
            attendanceModal.style.display = 'none';
        });
    }
    
    // Mark all present/absent buttons
    document.getElementById('markAllPresent').addEventListener('click', function() {
        document.querySelectorAll('.attendance-option').forEach(option => {
            option.value = 'present';
            option.querySelector('.present').classList.add('active');
            option.querySelector('.absent').classList.remove('active');
        });
    });
    
    document.getElementById('markAllAbsent').addEventListener('click', function() {
        document.querySelectorAll('.attendance-option').forEach(option => {
            option.value = 'absent';
            option.querySelector('.absent').classList.add('active');
            option.querySelector('.present').classList.remove('active');
        });
    });
    
    // Save attendance
    document.getElementById('saveAttendance').addEventListener('click', function() {
        alert('Attendance saved successfully!');
        attendanceModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === attendanceModal) {
            attendanceModal.style.display = 'none';
        }
    });
}

function populateAttendanceList() {
    const attendanceList = document.querySelector('.attendance-list');
    attendanceList.innerHTML = '';
    
    const sampleStudents = [
        { id: 1001, name: 'Ahmed Ziane' },
        { id: 1002, name: 'Fatima Alami' },
        { id: 1003, name: 'Youssef Benani' },
        { id: 1004, name: 'Lina Toumi' },
        { id: 1005, name: 'Karim El Mansouri' }
    ];
    
    sampleStudents.forEach(student => {
        const attendanceItem = document.createElement('div');
        attendanceItem.className = 'attendance-item';
        attendanceItem.innerHTML = `
            <div class="student-info">
                <span class="student-name">${student.name}</span>
                <span class="student-id">ID: ${student.id}</span>
            </div>
            <div class="attendance-options">
                <div class="attendance-option present active" data-value="present">
                    <i class="fas fa-check"></i> Present
                </div>
                <div class="attendance-option absent" data-value="absent">
                    <i class="fas fa-times"></i> Absent
                </div>
            </div>
        `;
        attendanceList.appendChild(attendanceItem);
    });
    
    // Add click events to attendance options
    document.querySelectorAll('.attendance-option').forEach(option => {
        option.addEventListener('click', function() {
            const parent = this.parentElement;
            parent.querySelectorAll('.attendance-option').forEach(opt => {
                opt.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

function initializeCalendar() {
    // Simple calendar implementation for attendance
    const calendarGrid = document.querySelector('.calendar-grid');
    if (!calendarGrid) return;
    
    // Create day headers
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Create calendar days
    for (let i = 1; i <= 31; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        day.textContent = i;
        
        // Mark some days with attendance status for demo
        if (i % 7 === 0) {
            day.classList.add('absent');
        } else if (i % 5 === 0) {
            day.classList.add('late');
        } else {
            day.classList.add('present');
        }
        
        calendarGrid.appendChild(day);
    }
}

function populateSampleData() {
    // Sample student data for teacher dashboard
    const sampleStudents = [
        { id: 1001, name: 'Ahmed Ziane', email: 'ahmed@zianeschool.com', attendance: '95%', grade: 'A-', performance: 'excellent' },
        { id: 1002, name: 'Fatima Alami', email: 'fatima@zianeschool.com', attendance: '92%', grade: 'B+', performance: 'good' },
        { id: 1003, name: 'Youssef Benani', email: 'youssef@zianeschool.com', attendance: '88%', grade: 'B', performance: 'good' },
        { id: 1004, name: 'Lina Toumi', email: 'lina@zianeschool.com', attendance: '85%', grade: 'C+', performance: 'average' },
        { id: 1005, name: 'Karim El Mansouri', email: 'karim@zianeschool.com', attendance: '78%', grade: 'C', performance: 'needs-improvement' }
    ];
    
    // Populate teacher student table
    const teacherTableBody = document.getElementById('teacherStudentsTableBody');
    if (teacherTableBody) {
        teacherTableBody.innerHTML = '';
        sampleStudents.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>
                    <div class="student-avatar">
                        <i class="fas fa-user"></i>
                        ${student.name}
                    </div>
                </td>
                <td>${student.email}</td>
                <td>
                    <div class="attendance-display">
                        <span class="attendance-value">${student.attendance}</span>
                        <div class="attendance-bar">
                            <div class="attendance-fill" style="width: ${student.attendance}"></div>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="grade-badge ${student.grade.toLowerCase()}">${student.grade}</span>
                </td>
                <td>
                    <span class="performance-badge ${student.performance}">${formatPerformance(student.performance)}</span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-primary">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-outline">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </td>
            `;
            teacherTableBody.appendChild(row);
        });
    }
}

function formatPerformance(performance) {
    const performanceMap = {
        'excellent': 'Excellent',
        'good': 'Good',
        'average': 'Average',
        'needs-improvement': 'Needs Improvement'
    };
    return performanceMap[performance] || performance;
}

function setupLogout() {
    document.getElementById('teacherLogout').addEventListener('click', function() {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
}