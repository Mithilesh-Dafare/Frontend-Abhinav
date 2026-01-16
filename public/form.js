// ============================================
// Multi-Step Form Handler
// Handles: Form navigation, validation, and submission
// ============================================

const form = document.getElementById('leadForm');
const formSteps = document.querySelectorAll('.form-step');
let currentStep = 0;

// Initialize form
if (form) {
    // Show first step
    showStep(0);
    
    // Next step buttons
    const nextButtons = form.querySelectorAll('.next-step');
    nextButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const step = button.closest('.form-step');
            const stepNumber = parseInt(step.dataset.step) - 1;
            
            if (validateStep(stepNumber)) {
                nextStep();
            }
        });
    });
    
    // Previous step buttons
    const prevButtons = form.querySelectorAll('.prev-step');
    prevButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            prevStep();
        });
    });
    
    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (validateStep(currentStep)) {
            await submitForm();
        }
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        input.addEventListener('input', () => {
            clearError(input);
        });
    });
}

function showStep(step) {
    formSteps.forEach((formStep, index) => {
        formStep.classList.remove('active');
        if (index === step) {
            formStep.classList.add('active');
        }
    });
    currentStep = step;
}

function nextStep() {
    if (currentStep < formSteps.length - 1) {
        showStep(currentStep + 1);
    }
}

function prevStep() {
    if (currentStep > 0) {
        showStep(currentStep - 1);
    }
}

function validateStep(step) {
    const stepElement = formSteps[step];
    const inputs = stepElement.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    const name = input.name;
    
    clearError(input);
    
    // Required field validation
    if (input.hasAttribute('required') && !value) {
        showError(input, 'This field is required');
        return false;
    }
    
    // Email validation
    if (type === 'email' && value) {
        if (!validateEmail(value)) {
            showError(input, 'Please enter a valid email address');
            return false;
        }
    }
    
    // Zip code validation
    if (name === 'zip_code' && value) {
        if (!validateZipCode(value)) {
            showError(input, 'Please enter a valid 5-digit zip code');
            return false;
        }
    }
    
    // Monthly bill validation
    if (name === 'monthly_bill' && value) {
        const billAmount = parseFloat(value);
        if (isNaN(billAmount) || billAmount <= 0) {
            showError(input, 'Please enter a valid amount');
            return false;
        }
    }
    
    return true;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateZipCode(zip) {
    const re = /^\d{5}$/;
    return re.test(zip);
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    
    if (errorMessage) {
        errorMessage.textContent = message;
        input.style.borderColor = 'var(--error)';
    }
}

function clearError(input) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    
    if (errorMessage) {
        errorMessage.textContent = '';
        input.style.borderColor = '';
    }
}

async function submitForm() {
    const formData = {
        full_name: document.getElementById('full_name').value.trim(),
        email: document.getElementById('email').value.trim(),
        zip_code: document.getElementById('zip_code').value.trim(),
        monthly_bill: parseFloat(document.getElementById('monthly_bill').value)
    };
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    try {
        // Use the global API client
        const data = await window.api.post('/api/leads', formData);
        
        // If we get here, the request was successful
        showSuccess();
        
    } catch (error) {
        console.error('Error submitting form:', error);
        showFormError(error.message || 'An error occurred. Please try again.');
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
}

function showFormError(message) {
    // Find the current active step
    const activeStep = document.querySelector('.form-step.active');
    if (activeStep) {
        // Try to find an error message container in the active step
        let errorContainer = activeStep.querySelector('.form-error-message');
        
        // If no error container exists, create one
        if (!errorContainer) {
            errorContainer = document.createElement('div');
            errorContainer.className = 'form-error-message';
            errorContainer.style.cssText = 'color: var(--error); padding: 1rem; background: #fee; border: 1px solid var(--error); border-radius: 8px; margin-top: 1rem;';
            activeStep.appendChild(errorContainer);
        }
        
        errorContainer.textContent = message;
        errorContainer.style.display = 'block';
        
        // Scroll to error
        errorContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Remove error after 5 seconds
        setTimeout(() => {
            errorContainer.style.display = 'none';
        }, 5000);
    } else {
        // Fallback: use alert if no active step found
        alert(message);
    }
}

function showSuccess() {
    // Hide all form steps
    formSteps.forEach(step => {
        step.classList.remove('active');
    });
    
    // Show success message
    const successMessage = document.getElementById('formSuccess');
    if (successMessage) {
        successMessage.classList.add('active');
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

