document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signup-form");
    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");
    const dob = document.getElementById("dob");
    const terms = document.getElementById("terms");
    const roles = document.getElementsByName("role");
    const feedback = document.getElementById("form-feedback");

    // Utility functions for validation classes
    const setError = (element, message) => {
        const inputGroup = element.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-message');
        
        errorDisplay.innerText = message;
        inputGroup.classList.add('error');
        element.classList.add('invalid');
        element.classList.remove('valid');
    };

    const setSuccess = (element) => {
        const inputGroup = element.parentElement;
        inputGroup.classList.remove('error');
        element.classList.add('valid');
        element.classList.remove('invalid');
    };

    // Validation Logic
    const isValidEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    const isValidDOB = (dob) => {
        const re = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/(19|20)\d{2}$/;
        return re.test(String(dob));
    };

    const validateInputs = () => {
        let isFormValid = true;

        // Name Validation
        if (fullname.value.trim() === '') {
            setError(fullname, 'Full Name is required');
            isFormValid = false;
        } else {
            setSuccess(fullname);
        }

        // Email Validation
        if (email.value.trim() === '') {
            setError(email, 'Email is required');
            isFormValid = false;
        } else if (!isValidEmail(email.value.trim())) {
            setError(email, 'Provide a valid email address');
            isFormValid = false;
        } else {
            setSuccess(email);
        }

        // Password Validation
        if (password.value.trim() === '') {
            setError(password, 'Password is required');
            isFormValid = false;
        } else if (password.value.length < 8) {
            setError(password, 'Password must be at least 8 characters');
            isFormValid = false;
        } else {
            setSuccess(password);
        }

        // Confirm Password Validation
        if (confirmPassword.value.trim() === '') {
            setError(confirmPassword, 'Please confirm your password');
            isFormValid = false;
        } else if (confirmPassword.value !== password.value) {
            setError(confirmPassword, 'Passwords do not match');
            isFormValid = false;
        } else {
            setSuccess(confirmPassword);
        }

        // DOB Validation
        if (dob.value.trim() === '') {
            setError(dob, 'Date of Birth is required');
            isFormValid = false;
        } else if (!isValidDOB(dob.value.trim())) {
            setError(dob, 'Use MM/DD/YYYY format');
            isFormValid = false;
        } else {
            setSuccess(dob);
        }

        // Radio Buttons (Role) Validation
        const roleError = document.querySelector('.role-error');
        let roleSelected = false;
        for(let i = 0; i < roles.length; i++) {
            if(roles[i].checked) roleSelected = true;
        }
        if (!roleSelected) {
            roleError.classList.add('show-error');
            isFormValid = false;
        } else {
            roleError.classList.remove('show-error');
        }

        // Checkbox Validation
        const termsError = document.querySelector('.terms-error');
        if (!terms.checked) {
            termsError.classList.add('show-error');
            isFormValid = false;
        } else {
            termsError.classList.remove('show-error');
        }

        return isFormValid;
    };

    // Handle Form Submission
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent page reload
        
        if (validateInputs()) {
            // Form is successfully validated
            feedback.innerText = "Signup successful! Welcome aboard.";
            feedback.classList.add("success");
            
            // Optional: Clear form after successful submit
            form.reset();
            
            // Remove valid styling from inputs after reset
            document.querySelectorAll('.valid').forEach(el => el.classList.remove('valid'));
        } else {
            feedback.classList.remove("success");
            feedback.style.display = "none";
        }
    });
});