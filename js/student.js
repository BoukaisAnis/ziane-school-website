// Student Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in and is a student
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (!currentUser || currentUser.role !== 'student') {
        // Redirect to login if not authenticated or not a student
        window.location.href = 'index.html';
        return;
    }
    
    // Set user name in header
    document.getElementById('studentUserName').textContent = currentUser.name;
    document.getElementById('studentWelcomeName').textContent = currentUser.name;
    
    // Setup dashboard functionality
    setupDashboardTabs();
    setupRegistrationForm();
    populateSchedule();
    setupLogout();
    setupResourceCategories();
});

function setupDashboardTabs() {
    // Student dashboard tabs
    const studentTabs = document.querySelectorAll('.nav-tab');
    studentTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab
            studentTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabName + 'Tab').classList.add('active');
        });
    });
}

function setupRegistrationForm() {
    const registrationForm = document.getElementById('studentRegistrationForm');
    const cancelBtn = document.getElementById('cancelRegistration');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            if (isValid) {
                // Show success message
                alert('Registration updated successfully!');
                
                // Update last updated timestamp
                const now = new Date();
                document.querySelector('.last-updated').textContent = 
                    `Last updated: ${now.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                    })}`;
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            // Reset form to original values
            document.getElementById('studentRegistrationForm').reset();
        });
    }
}

function populateSchedule() {
    const scheduleDays = document.querySelector('.schedule-days');
    if (!scheduleDays) return;
    
    // Sample schedule data
    const scheduleData = {
        monday: [
            { time: '8:00-9:30', subject: 'Mathematics', teacher: 'Dr. Hassan', room: '204' },
            { time: '10:00-11:30', subject: 'Physics', teacher: 'Ms. Amina', room: 'Lab 3' },
            { time: '1:00-2:30', subject: 'English', teacher: 'Mr. Omar', room: '112' }
        ],
        tuesday: [
            { time: '9:00-10:30', subject: 'History', teacher: 'Mr. Smith', room: '105' },
            { time: '11:00-12:30', subject: 'Mathematics', teacher: 'Dr. Hassan', room: '204' }
        ],
        wednesday: [
            { time: '8:00-9:30', subject: 'Physics', teacher: 'Ms. Amina', room: 'Lab 3' },
            { time: '10:00-11:30', subject: 'English', teacher: 'Mr. Omar', room: '112' },
            { time: '1:00-2:30', subject: 'Mathematics', teacher: 'Dr. Hassan', room: '204' }
        ],
        thursday: [
            { time: '9:00-10:30', subject: 'History', teacher: 'Mr. Smith', room: '105' },
            { time: '11:00-12:30', subject: 'Physics', teacher: 'Ms. Amina', room: 'Lab 3' }
        ],
        friday: [
            { time: '8:00-9:30', subject: 'Mathematics', teacher: 'Dr. Hassan', room: '204' },
            { time: '10:00-11:30', subject: 'English', teacher: 'Mr. Omar', room: '112' }
        ]
    };
    
    // Clear existing content
    scheduleDays.innerHTML = '';
    
    // Create schedule for each day
    Object.keys(scheduleData).forEach(day => {
        const dayColumn = document.createElement('div');
        dayColumn.className = 'schedule-day';
        
        scheduleData[day].forEach(classItem => {
            const classBlock = document.createElement('div');
            classBlock.className = 'schedule-class';
            classBlock.innerHTML = `
                <div class="class-time">${classItem.time}</div>
                <div class="class-subject">${classItem.subject}</div>
                <div class="class-teacher">${classItem.teacher}</div>
                <div class="class-room">Room ${classItem.room}</div>
            `;
            dayColumn.appendChild(classBlock);
        });
        
        scheduleDays.appendChild(dayColumn);
    });
}

function setupResourceCategories() {
    const categories = document.querySelectorAll('.category');
    categories.forEach(category => {
        category.addEventListener('click', function() {
            categories.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');
            
            // In a real app, this would filter resources
            const categoryName = this.getAttribute('data-category');
            console.log(`Filtering resources by category: ${categoryName}`);
        });
    });
}

function setupLogout() {
    document.getElementById('studentLogout').addEventListener('click', function() {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
}