// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeProfilePage();
    setupNavigation();
    setupFormHandlers();
    setupFileUploads();
    setupDynamicFields();
});

function initializeProfilePage() {
    console.log('Profile page initialized');
    
    // Set initial active section from URL hash or default to basic-info
    const hash = window.location.hash || '#basic-info';
    navigateToSection(hash.substring(1));
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.profile-nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            navigateToSection(sectionId);
            
            // Update URL hash
            window.location.hash = sectionId;
        });
    });
}

function navigateToSection(sectionId) {
    // Update navigation active state
    document.querySelectorAll('.profile-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-section="${sectionId}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
    
    // Update section visibility
    document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
    });
    
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
        
        // Smooth scroll to top of section
        activeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function setupFormHandlers() {
    // Save button
    const saveBtn = document.getElementById('saveBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            saveProfile();
        });
    }
    
    // Cancel button
    const cancelBtn = document.getElementById('cancelBtn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to discard your changes?')) {
                window.location.reload();
            }
        });
    }
    
    // Form validation
    const forms = document.querySelectorAll('.profile-form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    });
}

function validateField(field) {
    if (field.hasAttribute('required') && !field.value.trim()) {
        field.style.borderColor = '#f44336';
        return false;
    } else if (field.type === 'email' && field.value && !isValidEmail(field.value)) {
        field.style.borderColor = '#f44336';
        return false;
    } else {
        field.style.borderColor = '#e0e0e0';
        return true;
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function saveProfile() {
    console.log('Saving profile...');
    
    // Validate all required fields
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        alert('Please fill in all required fields correctly.');
        return;
    }
    
    // Collect form data
    const profileData = collectProfileData();
    console.log('Profile data:', profileData);
    
    // In a real application, send this data to the server
    // For now, show a success message
    showNotification('Profile saved successfully!', 'success');
    
    // Simulate API call
    setTimeout(() => {
        console.log('Profile saved to server');
    }, 1000);
}

function collectProfileData() {
    return {
        basicInfo: {
            firstName: document.getElementById('firstName')?.value,
            lastName: document.getElementById('lastName')?.value,
            email: document.getElementById('email')?.value,
            phone: document.getElementById('phone')?.value,
            dob: document.getElementById('dob')?.value,
            gender: document.getElementById('gender')?.value,
            address: document.getElementById('address')?.value,
            city: document.getElementById('city')?.value,
            state: document.getElementById('state')?.value,
            zipcode: document.getElementById('zipcode')?.value,
            linkedin: document.getElementById('linkedin')?.value,
            github: document.getElementById('github')?.value,
            portfolio: document.getElementById('portfolio')?.value
        },
        preferences: {
            jobRole: document.getElementById('jobRole')?.value,
            locations: document.getElementById('locations')?.value,
            jobType: document.getElementById('jobType')?.value,
            workMode: document.getElementById('workMode')?.value,
            minSalary: document.getElementById('minSalary')?.value,
            currency: document.getElementById('currency')?.value,
            availability: document.getElementById('availability')?.value
        }
    };
}

function setupFileUploads() {
    // Profile photo upload
    const photoUpload = document.getElementById('photoUpload');
    if (photoUpload) {
        photoUpload.addEventListener('change', function(e) {
            handlePhotoUpload(e.target.files[0]);
        });
    }
    
    // Resume upload
    const resumeUpload = document.getElementById('resumeUpload');
    if (resumeUpload) {
        resumeUpload.addEventListener('change', function(e) {
            handleResumeUpload(e.target.files[0]);
        });
    }
    
    // Drag and drop for resume
    const uploadArea = document.getElementById('resumeUploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#667eea';
            this.style.background = '#f8f9fa';
        });
        
        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '#e0e0e0';
            this.style.background = 'transparent';
        });
        
        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '#e0e0e0';
            this.style.background = 'transparent';
            
            const file = e.dataTransfer.files[0];
            if (file) {
                handleResumeUpload(file);
            }
        });
    }
}

function handlePhotoUpload(file) {
    if (!file) return;
    
    // Validate file type
    if (!file.type.match('image.*')) {
        alert('Please upload an image file (JPG, PNG)');
        return;
    }
    
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
    }
    
    // Preview image
    const reader = new FileReader();
    reader.onload = function(e) {
        const profilePhoto = document.getElementById('profilePhoto');
        if (profilePhoto) {
            profilePhoto.src = e.target.result;
        }
        
        showNotification('Profile photo updated!', 'success');
    };
    reader.readAsDataURL(file);
    
    console.log('Uploading photo:', file.name);
}

function handleResumeUpload(file) {
    if (!file) return;
    
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
        alert('Please upload a PDF or DOC file');
        return;
    }
    
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
    }
    
    console.log('Uploading resume:', file.name);
    showNotification('Resume uploaded successfully!', 'success');
    
    // In a real application, upload the file to the server
}

function setupDynamicFields() {
    // Add Education button
    const addEducationBtn = document.getElementById('addEducation');
    if (addEducationBtn) {
        addEducationBtn.addEventListener('click', function() {
            showNotification('Add education form would open here', 'info');
        });
    }
    
    // Add Skill button
    const addSkillBtn = document.getElementById('addSkill');
    if (addSkillBtn) {
        addSkillBtn.addEventListener('click', function() {
            const skill = prompt('Enter skill name:');
            if (skill && skill.trim()) {
                addSkillBadge(skill.trim());
            }
        });
    }
    
    // Remove skill buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-skill')) {
            const skillBadge = e.target.closest('.skill-badge');
            if (skillBadge && confirm('Remove this skill?')) {
                skillBadge.remove();
                showNotification('Skill removed', 'success');
            }
        }
    });
    
    // Add Certification button
    const addCertificationBtn = document.getElementById('addCertification');
    if (addCertificationBtn) {
        addCertificationBtn.addEventListener('click', function() {
            showNotification('Add certification form would open here', 'info');
        });
    }
    
    // Add Experience button
    const addExperienceBtn = document.getElementById('addExperience');
    if (addExperienceBtn) {
        addExperienceBtn.addEventListener('click', function() {
            showNotification('Add experience form would open here', 'info');
        });
    }
    
    // Add Project button
    const addProjectBtn = document.getElementById('addProject');
    if (addProjectBtn) {
        addProjectBtn.addEventListener('click', function() {
            showNotification('Add project form would open here', 'info');
        });
    }
}

function addSkillBadge(skillName) {
    const skillsGrid = document.querySelector('.skills-grid');
    if (!skillsGrid) return;
    
    const skillBadge = document.createElement('div');
    skillBadge.className = 'skill-badge';
    skillBadge.innerHTML = `
        <span>${skillName}</span>
        <button class="remove-skill">×</button>
    `;
    
    skillsGrid.appendChild(skillBadge);
    showNotification(`Added skill: ${skillName}`, 'success');
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        zIndex: '9999',
        fontWeight: '600',
        fontSize: '0.95rem',
        maxWidth: '400px',
        animation: 'slideInRight 0.3s ease'
    });
    
    // Set colors based on type
    if (type === 'success') {
        notification.style.background = '#4caf50';
        notification.style.color = 'white';
    } else if (type === 'error') {
        notification.style.background = '#f44336';
        notification.style.color = 'white';
    } else {
        notification.style.background = '#2196f3';
        notification.style.color = 'white';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Handle browser back/forward navigation
window.addEventListener('hashchange', function() {
    const hash = window.location.hash || '#basic-info';
    navigateToSection(hash.substring(1));
});

// Auto-save functionality (optional)
let autoSaveTimeout;
function setupAutoSave() {
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            clearTimeout(autoSaveTimeout);
            autoSaveTimeout = setTimeout(() => {
                console.log('Auto-saving...');
                // Save to localStorage or server
            }, 2000);
        });
    });
}

// Export functions for use in other scripts
window.ProfilePage = {
    navigateToSection,
    saveProfile,
    showNotification,
    addSkillBadge
};
