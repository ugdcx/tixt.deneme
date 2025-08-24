document.addEventListener('DOMContentLoaded', () => {
    // --- Password Toggle Functionality ---
    const passwordInput = document.getElementById('password');
    const togglePasswordButton = document.getElementById('toggle-password');

    if (togglePasswordButton && passwordInput) {
        togglePasswordButton.addEventListener('click', () => {
            // Toggle the type attribute
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Optional: Change the icon or aria-label based on state
            // For now, we'll just toggle the aria-label
            if (type === 'password') {
                togglePasswordButton.setAttribute('aria-label', 'Show password');
            } else {
                togglePasswordButton.setAttribute('aria-label', 'Hide password');
            }
        });
    }

    // --- Role Selection Functionality ---
    const roleButtons = document.querySelectorAll('.role-btn');

    roleButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            roleButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            // Add 'active' class to the clicked button
            button.classList.add('active');
        });
    });

    // --- Form Validation ---
    const loginForm = document.querySelector('.login-form');
    const usernameInput = document.getElementById('username');
    const errorContainer = document.getElementById('error-messages');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual submission
            errorContainer.innerHTML = ''; // Clear previous errors
            errorContainer.style.display = 'none';

            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();
            let errors = [];

            // 1. Check for empty fields
            if (username === '') {
                errors.push('Username/Email is required.');
            }
            if (password === '') {
                errors.push('Password is required.');
            }

            // 2. Check for valid email format (simple regex)
            if (username !== '' && !/^\S+@\S+\.\S+$/.test(username)) {
                // This check is basic and assumes the username is an email.
                // A real app might have different logic for username vs email.
                errors.push('Please enter a valid email address.');
            }

            if (errors.length > 0) {
                errorContainer.style.display = 'block';
                errors.forEach(error => {
                    const errorElement = document.createElement('p');
                    errorElement.textContent = error;
                    errorContainer.appendChild(errorElement);
                });
            } else {
                // If validation passes
                console.log('Form submitted successfully');
                // Here you would typically send the data to a server
                loginForm.submit(); // Or use fetch()
            }
        });
    }

    // --- Dark/Light Mode Toggle (Placeholder) ---
    const themeSwitch = document.getElementById('theme-switch');
    if (themeSwitch) {
        themeSwitch.addEventListener('change', () => {
            // In a real app, you would add/remove a 'dark-mode' class on the body
            // and have corresponding CSS variables.
            if (themeSwitch.checked) {
                console.log('Dark mode enabled');
                // document.body.classList.add('dark-mode');
            } else {
                console.log('Light mode enabled');
                // document.body.classList.remove('dark-mode');
            }
        });
    }
});
