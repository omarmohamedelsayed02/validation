     // Initialize form
        document.addEventListener('DOMContentLoaded', function() {
            populateDays();
            populateYears();
            setupEventListeners();
        });

        // Populate days dropdown
        function populateDays() {
            const daySelect = document.getElementById('day');
            for (let i = 1; i <= 31; i++) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i;
                daySelect.appendChild(option);
            }
        }

        // Populate years dropdown
        function populateYears() {
            const yearSelect = document.getElementById('year');
            const currentYear = new Date().getFullYear();
            for (let i = currentYear; i >= currentYear - 100; i--) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i;
                yearSelect.appendChild(option);
            }
        }

        // Setup event listeners
        function setupEventListeners() {
            const form = document.getElementById('registrationForm');
            const inputs = form.querySelectorAll('input, select');

            // Real-time validation
            inputs.forEach(input => {
                input.addEventListener('blur', () => validateField(input));
                input.addEventListener('input', () => {
                    if (input.id === 'password') {
                        checkPasswordStrength(input.value);
                        validatePasswordRequirements(input.value);
                    }
                    if (input.id === 'confirmPassword') {
                        validatePasswordMatch();
                    }
                    clearError(input);
                });
            });
            
            // Country code change listener
            document.getElementById('countryCode').addEventListener('change', () => {
                const phoneInput = document.getElementById('phone');
                if (phoneInput.value) {
                    validateField(phoneInput);
                }
                updatePhonePlaceholder();
            });

            // Form submission
            form.addEventListener('submit', handleSubmit);
        }

        // Validate individual field
        function validateField(field) {
            const value = field.value.trim();
            let isValid = true;

            switch (field.id) {
                case 'name':
                    isValid = validateName(value);
                    break;
                case 'email':
                    isValid = validateEmail(value);
                    break;
                case 'phone':
                    isValid = validatePhone(value);
                    break;
                case 'day':
                case 'month':
                case 'year':
                    isValid = validateDate();
                    break;
                case 'password':
                    isValid = validatePassword(value);
                    break;
                case 'confirmPassword':
                    isValid = validatePasswordMatch();
                    break;
            }

            return isValid;
        }

        // Name validation
        function validateName(name) {
            if (!name) {
                showError('name', 'Name is required');
                return false;
            }
            if (name.length < 2) {
                showError('name', 'Name must be at least 2 characters');
                return false;
            }
            if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(name)) {
                showError('name', 'Name must contain only letters');
                return false;
            }
            showSuccess('name');
            return true;
        }

        // Email validation
        function validateEmail(email) {
            if (!email) {
                showError('email', 'Email is required');
                return false;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showError('email', 'Invalid email address');
                return false;
            }
            showSuccess('email');
            return true;
        }

        // Phone validation
        function validatePhone(phone) {
            if (!phone) {
                showError('phone', 'Phone number is required');
                return false;
            }
            
            const countryCode = document.getElementById('countryCode').value;
            let phoneRegex;
            let errorMessage;
            
            // Different validation based on country code
            switch (countryCode) {
                case '+213': // Algeria
                    phoneRegex = /^[5-7][0-9]{8}$/;
                    errorMessage = 'Phone must start with 5, 6, or 7 and be 9 digits';
                    break;
                case '+966': // Saudi Arabia
                    phoneRegex = /^5[0-9]{8}$/;
                    errorMessage = 'Phone must start with 5 and be 9 digits';
                    break;
                case '+1': // US/Canada
                    phoneRegex = /^[2-9][0-9]{9}$/;
                    errorMessage = 'Phone must be 10 digits';
                    break;
                case '+44': // UK
                    phoneRegex = /^[1-9][0-9]{8,9}$/;
                    errorMessage = 'Phone must be 9-10 digits';
                    break;
                case '+971': // UAE
                    phoneRegex = /^5[0-9]{8}$/;
                    errorMessage = 'Phone must start with 5 and be 9 digits';
                    break;
                case '+20': // Egypt
                    phoneRegex = /^1[0-9]{8,9}$/;
                    errorMessage = 'Phone must start with 1 and be 9-10 digits';
                    break;
                default:
                    phoneRegex = /^[0-9]{7,15}$/;
                    errorMessage = 'Phone must be 7-15 digits';
            }
            
            if (!phoneRegex.test(phone)) {
                showError('phone', errorMessage);
                return false;
            }
            showSuccess('phone');
            return true;
        }

        // Date validation
        function validateDate() {
            const day = document.getElementById('day').value;
            const month = document.getElementById('month').value;
            const year = document.getElementById('year').value;

            let isValid = true;

            if (!day) {
                showError('day', 'Day is required');
                isValid = false;
            } else {
                clearError(document.getElementById('day'));
            }

            if (!month) {
                showError('month', 'Month is required');
                isValid = false;
            } else {
                clearError(document.getElementById('month'));
            }

            if (!year) {
                showError('year', 'Year is required');
                isValid = false;
            } else {
                // Check if user is at least 13 years old
                const currentYear = new Date().getFullYear();
                if (currentYear - parseInt(year) < 13) {
                    showError('year', 'You must be at least 13 years old');
                    isValid = false;
                } else {
                    clearError(document.getElementById('year'));
                }
            }

            // Validate actual date
            if (day && month && year) {
                const date = new Date(year, month - 1, day);
                if (date.getDate() != day || date.getMonth() != month - 1 || date.getFullYear() != year) {
                    showError('day', 'Invalid date');
                    isValid = false;
                }
            }

            return isValid;
        }

        // Password validation
        function validatePassword(password) {
            if (!password) {
                showError('password', 'Password is required');
                return false;
            }

            const requirements = {
                length: password.length >= 8,
                upper: /[A-Z]/.test(password),
                lower: /[a-z]/.test(password),
                number: /\d/.test(password)
            };

            const allMet = Object.values(requirements).every(req => req);

            if (!allMet) {
                showError('password', 'Password does not meet all requirements');
                return false;
            }

            showSuccess('password');
            return true;
        }

        // Password match validation
        function validatePasswordMatch() {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (!confirmPassword) {
                showError('confirmPassword', 'Password confirmation is required');
                return false;
            }

            if (password !== confirmPassword) {
                showError('confirmPassword', 'Passwords do not match');
                return false;
            }

            showSuccess('confirmPassword');
            return true;
        }

        // Check password strength
        function checkPasswordStrength(password) {
            const strengthBar = document.getElementById('passwordStrengthBar');
            let strength = 0;

            if (password.length >= 8) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[a-z]/.test(password)) strength++;
            if (/\d/.test(password)) strength++;
            if (/[^A-Za-z0-9]/.test(password)) strength++;

            strengthBar.className = 'password-strength-bar';
            
            if (strength <= 1) {
                strengthBar.classList.add('strength-weak');
            } else if (strength <= 2) {
                strengthBar.classList.add('strength-fair');
            } else if (strength <= 3) {
                strengthBar.classList.add('strength-good');
            } else {
                strengthBar.classList.add('strength-strong');
            }
        }

        // Validate password requirements
        function validatePasswordRequirements(password) {
            const requirements = {
                length: { element: 'lengthReq', test: password.length >= 8 },
                upper: { element: 'upperReq', test: /[A-Z]/.test(password) },
                lower: { element: 'lowerReq', test: /[a-z]/.test(password) },
                number: { element: 'numberReq', test: /\d/.test(password) }
            };

            Object.values(requirements).forEach(req => {
                const element = document.getElementById(req.element);
                const icon = element.querySelector('.requirement-icon');
                
                if (req.test) {
                    element.classList.add('met');
                    icon.className = 'fas fa-check requirement-icon';
                } else {
                    element.classList.remove('met');
                    icon.className = 'fas fa-times requirement-icon';
                }
            });
        }

        // Toggle password visibility
        function togglePassword(fieldId) {
            const field = document.getElementById(fieldId);
            const toggle = document.getElementById(fieldId + 'Toggle');
            
            if (field.type === 'password') {
                field.type = 'text';
                toggle.className = 'fas fa-eye-slash';
            } else {
                field.type = 'password';
                toggle.className = 'fas fa-eye';
            }
        }

        // Show error message
        function showError(fieldId, message) {
            const field = document.getElementById(fieldId);
            const errorElement = document.getElementById(fieldId + 'Error');
            const successElement = document.getElementById(fieldId + 'Success');

            field.classList.remove('success');
            field.classList.add('error');
            
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.style.display = 'block';
            }
            
            if (successElement) {
                successElement.style.display = 'none';
            }
        }

        // Show success message
        function showSuccess(fieldId) {
            const field = document.getElementById(fieldId);
            const errorElement = document.getElementById(fieldId + 'Error');
            const successElement = document.getElementById(fieldId + 'Success');

            field.classList.remove('error');
            field.classList.add('success');
            
            if (errorElement) {
                errorElement.style.display = 'none';
            }
            
            if (successElement) {
                successElement.style.display = 'block';
            }
        }

        // Clear error
        function clearError(field) {
            field.classList.remove('error');
            const errorElement = document.getElementById(field.id + 'Error');
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        }

        // Handle form submission
        function handleSubmit(e) {
            e.preventDefault();
            
            const form = e.target;
            const inputs = form.querySelectorAll('input, select');
            let isFormValid = true;

            // Validate all fields
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isFormValid = false;
                }
            });

            if (!isFormValid) {
                // Animate form shake
                gsap.to(form, { duration: 0.1, x: -10 });
                gsap.to(form, { duration: 0.1, x: 10, delay: 0.1 });
                gsap.to(form, { duration: 0.1, x: -5, delay: 0.2 });
                gsap.to(form, { duration: 0.1, x: 0, delay: 0.3 });
                return;
            }

            // Show loading state
            const submitBtn = document.getElementById('submitBtn');
            const submitText = document.getElementById('submitText');
            const submitSpinner = document.getElementById('submitSpinner');

            submitBtn.disabled = true;
            submitText.style.display = 'none';
            submitSpinner.classList.remove('hidden');

            // Simulate API call
            setTimeout(() => {
                submitBtn.disabled = false;
                submitText.style.display = 'inline';
                submitSpinner.classList.add('hidden');
                
                // Show success modal
                showSuccessModal();
            }, 2000);
        }

        // Show success modal
        function showSuccessModal() {
            const modal = document.getElementById('successModal');
            modal.classList.add('show');
            
            // Animate success content
            gsap.from('.success-content', {
                duration: 0.5,
                scale: 0.8,
                opacity: 0,
                ease: 'back.out(1.7)'
            });
        }

        // Close success modal
        function closeSuccessModal() {
            const modal = document.getElementById('successModal');
            modal.classList.remove('show');
            
            // Reset form
            document.getElementById('registrationForm').reset();
            
            // Clear all validation states
            const inputs = document.querySelectorAll('input, select');
            inputs.forEach(input => {
                input.classList.remove('error', 'success');
            });
            
            // Hide all messages
            document.querySelectorAll('.error-message, .success-message').forEach(msg => {
                msg.style.display = 'none';
            });
            
            // Reset password strength
            document.getElementById('passwordStrengthBar').className = 'password-strength-bar';
            
            // Reset password requirements
            document.querySelectorAll('.requirement').forEach(req => {
                req.classList.remove('met');
                req.querySelector('.requirement-icon').className = 'fas fa-times requirement-icon';
            });
        }

        // Update phone placeholder based on country
        function updatePhonePlaceholder() {
            const countryCode = document.getElementById('countryCode').value;
            const phoneInput = document.getElementById('phone');
            
            const placeholders = {
                '+213': '5xxxxxxxx',
                '+966': '5xxxxxxxx',
                '+1': '2xxxxxxxxx',
                '+44': '7xxxxxxxxx',
                '+971': '5xxxxxxxx',
                '+20': '1xxxxxxxxx',
                '+33': 'xxxxxxxxx',
                '+49': 'xxxxxxxxx',
                '+39': 'xxxxxxxxx',
                '+34': 'xxxxxxxxx',
                '+31': 'xxxxxxxxx',
                '+86': 'xxxxxxxxxxx',
                '+81': 'xxxxxxxxxx',
                '+91': 'xxxxxxxxxx'
            };
            
            phoneInput.placeholder = placeholders[countryCode] || 'xxxxxxxxx';
        }
        
        // Add floating animation to form
        gsap.to('.form-container', {
            duration: 6,
            y: -10,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut'
        });
        (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9741f444363c5236',t:'MTc1NjAyOTExOC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();

 