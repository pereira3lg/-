// ========================================
// BarberFlow - Auth JavaScript
// ========================================

// Check if user is logged in
function isAuthenticated() {
    return localStorage.getItem('barberflow_logged_in') === 'true';
}

// Get current user
function getCurrentUser() {
    const userData = localStorage.getItem('barberflow_user');
    return userData ? JSON.parse(userData) : null;
}

// Login function
function login(email, password, remember = false) {
    // Demo validation
    if (email === 'demo@barberflow.com' && password === 'demo123') {
        const userData = {
            name: 'João Silva',
            email: email,
            plan: 'professional',
            barbershop: 'Barbearia Classic'
        };
        
        localStorage.setItem('barberflow_user', JSON.stringify(userData));
        localStorage.setItem('barberflow_logged_in', 'true');
        
        if (remember) {
            localStorage.setItem('barberflow_remember', 'true');
        }
        
        return { success: true, user: userData };
    }
    
    // Check registered users in localStorage
    const registeredUsers = JSON.parse(localStorage.getItem('barberflow_users') || '[]');
    const user = registeredUsers.find(u => u.email === email);
    
    if (user && user.password === password) {
        const userData = {
            name: user.name,
            email: user.email,
            plan: user.plan,
            barbershop: user.barbershop
        };
        
        localStorage.setItem('barberflow_user', JSON.stringify(userData));
        localStorage.setItem('barberflow_logged_in', 'true');
        
        if (remember) {
            localStorage.setItem('barberflow_remember', 'true');
        }
        
        return { success: true, user: userData };
    }
    
    return { success: false, message: 'Email ou senha incorretos' };
}

// Register function
function register(userData) {
    const { name, email, password, phone, barbershop, plan } = userData;
    
    // Check if email already exists
    const registeredUsers = JSON.parse(localStorage.getItem('barberflow_users') || '[]');
    
    if (registeredUsers.find(u => u.email === email)) {
        return { success: false, message: 'Este email já está cadastrado' };
    }
    
    // Add new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        phone,
        barbershop,
        plan: plan || 'professional',
        createdAt: new Date().toISOString()
    };
    
    registeredUsers.push(newUser);
    localStorage.setItem('barberflow_users', JSON.stringify(registeredUsers));
    
    // Auto login after register
    const loginData = {
        name: newUser.name,
        email: newUser.email,
        plan: newUser.plan,
        barbershop: newUser.barbershop
    };
    
    localStorage.setItem('barberflow_user', JSON.stringify(loginData));
    localStorage.setItem('barberflow_logged_in', 'true');
    
    return { success: true, user: loginData };
}

// Logout function
function logout() {
    localStorage.removeItem('barberflow_logged_in');
    localStorage.removeItem('barberflow_user');
    localStorage.removeItem('barberflow_remember');
    window.location.href = 'login.html';
}

// Password toggle
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Social login (demo)
function socialLogin(provider) {
    Swal.fire({
        icon: 'info',
        title: 'Em breve',
        text: `Login com ${provider.charAt(0).toUpperCase() + provider.slice(1)} estará disponível em breve!`,
        confirmButtonColor: '#d4a574'
    });
}

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    let feedback = '';
    
    if (password.length >= 6) strength++;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    if (strength <= 2) {
        return { level: 'weak', text: 'Senha fraca', color: '#ef4444' };
    } else if (strength <= 3) {
        return { level: 'medium', text: 'Senha média', color: '#ffc107' };
    } else {
        return { level: 'strong', text: 'Senha forte', color: '#00d26a' };
    }
}

// Initialize auth forms
document.addEventListener('DOMContentLoaded', function() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember')?.checked || false;
            
            const result = login(email, password, remember);
            
            if (result.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'Bem-vindo!',
                    text: 'Login realizado com sucesso!',
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    window.location.href = 'dashboard.html';
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: result.message,
                    confirmButtonColor: '#d4a574'
                });
            }
        });
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const userData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                password: document.getElementById('password').value,
                phone: document.getElementById('phone').value,
                barbershop: document.getElementById('barbershop').value,
                plan: document.getElementById('plan')?.value || 'professional'
            };
            
            const result = register(userData);
            
            if (result.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'Conta criada!',
                    text: 'Bem-vindo ao BarberFlow!',
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    window.location.href = 'dashboard.html';
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: result.message,
                    confirmButtonColor: '#d4a574'
                });
            }
        });
        
        // Password strength
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                const result = checkPasswordStrength(this.value);
                const strengthFill = document.getElementById('strengthFill');
                const strengthText = document.getElementById('strengthText');
                
                if (strengthFill && strengthText) {
                    strengthFill.className = 'strength-fill ' + result.level;
                    strengthText.textContent = result.text;
                    strengthText.style.color = result.color;
                }
            });
        }
    }
    
    // Redirect if already logged in
    if (isAuthenticated() && (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html'))) {
        window.location.href = 'dashboard.html';
    }
});
