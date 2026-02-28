// ========================================
// BarberFlow - Dashboard JavaScript
// ========================================

// Check authentication
function checkAuth() {
    const isLoggedIn = localStorage.getItem('barberflow_logged_in');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Get current user
function getUser() {
    const userData = localStorage.getItem('barberflow_user');
    return userData ? JSON.parse(userData) : null;
}

// Toggle sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('show');
}

// Toggle user menu
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    const userMenu = document.querySelector('.user-menu');
    const dropdown = document.getElementById('userDropdown');
    
    if (userMenu && dropdown && !userMenu.contains(e.target)) {
        dropdown.classList.remove('show');
    }
});

// Modal functions
function openModal(type) {
    const modal = document.getElementById('modalOverlay');
    if (modal) {
        modal.classList.add('show');
    }
}

function closeModal(event) {
    const modal = document.getElementById('modalOverlay');
    if (modal) {
        if (!event || event.target === modal) {
            modal.classList.remove('show');
        }
    }
}

// Save appointment
function saveAppointment() {
    Swal.fire({
        icon: 'success',
        title: 'Agendamento criado!',
        text: 'O agendamento foi criado com sucesso.',
        confirmButtonColor: '#d4a574'
    }).then(() => {
        closeModal();
    });
}

// Logout
function logout() {
    localStorage.removeItem('barberflow_logged_in');
    localStorage.removeItem('barberflow_user');
    localStorage.removeItem('barberflow_remember');
    window.location.href = 'login.html';
}

// Get today's date
function getTodayDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('pt-BR', options);
}

// Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Get appointments for today
function getTodayAppointments() {
    return [
        {
            id: 1,
            time: '09:00',
            duration: 45,
            client: 'Carlos Silva',
            service: 'Corte + Barba',
            barber: 'João Silva',
            status: 'confirmed'
        },
        {
            id: 2,
            time: '10:00',
            duration: 30,
            client: 'Pedro Santos',
            service: 'Corte Masculino',
            barber: 'Pedro Santos',
            status: 'confirmed'
        },
        {
            id: 3,
            time: '11:00',
            duration: 60,
            client: 'Marcos Oliveira',
            service: 'Barba Modelada',
            barber: 'João Silva',
            status: 'pending'
        },
        {
            id: 4,
            time: '14:00',
            duration: 45,
            client: 'João Costa',
            service: 'Corte + Barba',
            barber: 'Pedro Santos',
            status: 'confirmed'
        },
        {
            id: 5,
            time: '15:30',
            duration: 30,
            client: 'Lucas Almeida',
            service: 'Corte Infantil',
            barber: 'João Silva',
            status: 'confirmed'
        }
    ];
}

// Get stats
function getStats() {
    return {
        clients: 847,
        appointmentsToday: 12,
        revenueToday: 2450,
        rating: 4.9,
        clientsChange: 12,
        appointmentsChange: 8,
        revenueChange: 23,
        ratingChange: 0.2
    };
}

// Render schedule
function renderSchedule() {
    const scheduleList = document.querySelector('.schedule-list');
    if (!scheduleList) return;
    
    const appointments = getTodayAppointments();
    
    scheduleList.innerHTML = appointments.map(apt => `
        <div class="schedule-item">
            <div class="schedule-time">
                <div class="time">${apt.time}</div>
                <div class="duration">${apt.duration}min</div>
            </div>
            <div class="schedule-client">
                <div class="name">${apt.client}</div>
                <div class="service">${apt.service}</div>
            </div>
            <div class="schedule-barber">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="${apt.barber}">
            </div>
            <span class="schedule-status ${apt.status}">${apt.status === 'confirmed' ? 'Confirmado' : 'Pendente'}</span>
        </div>
    `).join('');
}

// Update stats
function updateStats() {
    const stats = getStats();
    
    // Animate numbers
    animateNumber('.stat-card:nth-child(1) .stat-value', stats.clients);
    animateNumber('.stat-card:nth-child(2) .stat-value', stats.appointmentsToday);
    animateNumber('.stat-card:nth-child(3) .stat-value', 'R$ ' + stats.revenueToday.toLocaleString('pt-BR'));
    animateNumber('.stat-card:nth-child(4) .stat-value', stats.rating);
}

function animateNumber(selector, target) {
    const element = document.querySelector(selector);
    if (!element) return;
    
    if (typeof target === 'string' && target.includes('R$')) {
        element.textContent = target;
        return;
    }
    
    if (typeof target === 'number') {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString('pt-BR');
        }, 20);
    } else {
        element.textContent = target;
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (!checkAuth()) return;
    
    const user = getUser();
    if (user) {
        // Update user info if elements exist
        const userNameElements = document.querySelectorAll('.user-name');
        userNameElements.forEach(el => {
            el.textContent = user.name;
        });
        
        const userPlanElements = document.querySelectorAll('.user-plan');
        userPlanElements.forEach(el => {
            el.textContent = 'Plano ' + (user.plan === 'professional' ? 'Profissional' : user.plan);
        });
    }
    
    // Render schedule
    renderSchedule();
    
    // Update stats
    updateStats();
});

// Mobile menu
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Scroll reveal
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.85;
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', checkReveal);
    checkReveal();
}

// Initialize
initScrollReveal();
