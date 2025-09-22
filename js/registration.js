// Registration Form Functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeRegistrationForm();
});

function initializeRegistrationForm() {
    // Section navigation
    const navItems = document.querySelectorAll('.nav-item');
    const nextButtons = document.querySelectorAll('.next-section');
    const prevButtons = document.querySelectorAll('.prev-section');
    
    // Initialize first section
    showSection('personal');
    
    // Navigation items click
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            if (validateCurrentSection()) {
                showSection(section);
            }
        });
    });
    
    // Next buttons
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const nextSection = this.getAttribute('data-next');
            if (validateCurrentSection()) {
                showSection(nextSection);
            }
        });
    });
    
    // Previous buttons
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const prevSection = this.getAttribute('data-prev');
            showSection(prevSection);
        });
    });
    
    // Form submission
    const registrationForm = document.getElementById('studentRegistrationForm');
    const successModal = document.getElementById('successModal');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate all sections before submission
            if (!validateAllSections()) {
                alert('Please complete all required fields before submitting.');
                return;
            }
            
            // Validate confirmation checkbox
            const confirmation = document.getElementById('confirmation');
            if (!confirmation || !confirmation.checked) {
                alert('Please confirm that all information is accurate before submitting.');
                return;
            }
            
            // Show success modal
            if (successModal) {
                successModal.style.display = 'block';
            }
        });
    }
    
    // Close success modal
    const closeModalBtn = document.getElementById('closeSuccessModal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            if (successModal) {
                successModal.style.display = 'none';
                // Redirect to dashboard or refresh
                window.location.href = 'student-dashboard.html';
            }
        });
    }
    
    // File upload functionality
    const uploadArea = document.querySelector('.upload-area');
    if (uploadArea) {
        uploadArea.addEventListener('click', function() {
            const input = document.createElement('input');
            input.type = 'file';
            input.multiple = true;
            input.accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx';
            input.onchange = function(e) {
                handleFileUpload(e.target.files);
            };
            input.click();
        });
        
        // Drag and drop functionality
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-over');
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            handleFileUpload(e.dataTransfer.files);
        });
    }
    
    // Add real-time validation to required fields
    setupRealTimeValidation();
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Activate corresponding nav item
    const targetNavItem = document.querySelector(`.nav-item[data-section="${sectionName}"]`);
    if (targetNavItem) {
        targetNavItem.classList.add('active');
    }
    
    // Scroll to top of form
    const formContent = document.querySelector('.form-content');
    if (formContent) {
        formContent.scrollTop = 0;
    }
}

function handleFileUpload(files) {
    if (files && files.length > 0) {
        // Simulate file upload process
        const uploadContent = document.querySelector('.upload-content');
        if (!uploadContent) return;
        
        const originalContent = uploadContent.innerHTML;
        
        uploadContent.innerHTML = `
            <div class="uploading">
                <i class="fas fa-spinner fa-spin"></i>
                <h4>Uploading Files...</h4>
                <p>Please wait while we process your files</p>
            </div>
        `;
        
        // Simulate upload delay
        setTimeout(() => {
            uploadContent.innerHTML = `
                <i class="fas fa-check-circle" style="color: #10b981;"></i>
                <h4>Upload Complete!</h4>
                <p>${files.length} file(s) uploaded successfully</p>
                <small>You can upload more files if needed</small>
            `;
            
            // Reset after 3 seconds
            setTimeout(() => {
                uploadContent.innerHTML = originalContent;
            }, 3000);
        }, 2000);
    }
}

function validateCurrentSection() {
    const activeSection = document.querySelector('.form-section.active');
    if (!activeSection) return true;
    
    return validateFormSection(activeSection);
}

function validateAllSections() {
    const sections = document.querySelectorAll('.form-section');
    let allValid = true;
    
    sections.forEach(section => {
        if (!validateFormSection(section)) {
            allValid = false;
        }
    });
    
    return allValid;
}

function validateFormSection(section) {
    const inputs = section.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            markFieldAsInvalid(input);
        } else {
            markFieldAsValid(input);
            
            // Additional validation for specific field types
            if (input.type === 'email' && !isValidEmail(input.value)) {
                isValid = false;
                markFieldAsInvalid(input, 'Please enter a valid email address');
            }
            
            if (input.type === 'tel' && !isValidPhone(input.value)) {
                isValid = false;
                markFieldAsInvalid(input, 'Please enter a valid phone number');
            }
        }
    });
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Basic phone validation - adjust as needed
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function markFieldAsInvalid(input, message = 'This field is required') {
    input.classList.add('error');
    
    // Remove existing error message
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    errorMessage.style.color = '#ef4444';
    errorMessage.style.fontSize = '0.8rem';
    errorMessage.style.marginTop = '5px';
    
    input.parentNode.appendChild(errorMessage);
}

function markFieldAsValid(input) {
    input.classList.remove('error');
    
    // Remove error message
    const errorMessage = input.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function setupRealTimeValidation() {
    // Add input event listeners to required fields
    document.querySelectorAll('input[required], select[required]').forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                markFieldAsValid(this);
                
                // Additional validation
                if (this.type === 'email' && !isValidEmail(this.value)) {
                    markFieldAsInvalid(this, 'Please enter a valid email address');
                }
                
                if (this.type === 'tel' && !isValidPhone(this.value)) {
                    markFieldAsInvalid(this, 'Please enter a valid phone number');
                }
            } else {
                markFieldAsInvalid(this);
            }
        });
        
        // Clear error on input
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                markFieldAsValid(this);
            }
        });
    });
}

// Add CSS for drag-over state
const style = document.createElement('style');
style.textContent = `
    .upload-area.drag-over {
        border-color: #1e3a8a !important;
        background: #f0f4f8 !important;
    }
    
    .form-group input.error,
    .form-group select.error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
    
    .fa-spin {
        animation: fa-spin 2s infinite linear;
    }
    
    @keyframes fa-spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);