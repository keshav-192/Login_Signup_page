const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const showRegister = document.getElementById('showRegister');
        const showLogin = document.getElementById('showLogin');
        const loginMessage = document.getElementById('loginMessage');
        const registerMessage = document.getElementById('registerMessage');

        // Toggle between login and register forms
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            registerMessage.textContent = '';
            registerMessage.className = 'message';
        });

        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            loginMessage.textContent = '';
            loginMessage.className = 'message';
        });

        // Toggle password visibility
        function togglePassword(inputId, icon) {
            const input = document.getElementById(inputId);
            if (input.type === 'password') {
                input.type = 'text';
                icon.textContent = '🙈';
            } else {
                input.type = 'password';
                icon.textContent = '👁️';
            }
        }

        // Initialize local storage for accounts if not exists
        if (!localStorage.getItem('accounts')) {
            localStorage.setItem('accounts', JSON.stringify([]));
        }

        // Register form submission
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('registerName').value.trim();
            const email = document.getElementById('registerEmail').value.trim();
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;

            // Validation
            if (password.length < 6) {
                showMessage(registerMessage, 'Password must be at least 6 characters', 'error');
                return;
            }

            if (password !== confirmPassword) {
                showMessage(registerMessage, 'Passwords do not match', 'error');
                return;
            }

            // Check if email already exists
            const accounts = JSON.parse(localStorage.getItem('accounts'));
            const existingAccount = accounts.find(account => account.email === email);
            
            if (existingAccount) {
                showMessage(registerMessage, 'Email already registered', 'error');
                return;
            }

            // Create new account
            const newAccount = {
                name,
                email,
                password // Note: In a real app, you should hash the password before storing
            };

            accounts.push(newAccount);
            localStorage.setItem('accounts', JSON.stringify(accounts));

            // Show success message and switch to login form
            showMessage(registerMessage, 'Registration successful! Please login.', 'success');
            registerForm.reset();
            
            // Auto switch to login form after 2 seconds
            setTimeout(() => {
                registerForm.style.display = 'none';
                loginForm.style.display = 'block';
                loginMessage.textContent = '';
                loginMessage.className = 'message';
            }, 2000);
        });

        // Login form submission
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            // Check credentials
            const accounts = JSON.parse(localStorage.getItem('accounts'));
            const account = accounts.find(acc => acc.email === email && acc.password === password);
            
            if (account) {
                // Store current user in localStorage (simulated session)
                localStorage.setItem('currentUser', JSON.stringify(account));
                showMessage(loginMessage, `Welcome back, ${account.name}! Redirecting...`, 'success');
                loginForm.reset();
                
                // Redirect to index.html after 1.5 seconds
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showMessage(loginMessage, 'Invalid email or password', 'error');
            }
        });

        // Helper function to show messages
        function showMessage(element, message, type) {
            element.textContent = message;
            element.className = `message ${type}`;
        }
