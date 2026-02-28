// ========================================
// BarberFlow - Admin JavaScript
// ========================================

// Check if admin
function isAdmin() {
    const user = localStorage.getItem('barberflow_user');
    if (!user) return false;
    
    // In a real app, check user role
    return true;
}

// Toggle sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('show');
}

// Logout
function logout() {
    localStorage.removeItem('barberflow_logged_in');
    localStorage.removeItem('barberflow_user');
    window.location.href = 'login.html';
}

// Get admin stats
function getAdminStats() {
    return {
        totalBarbershops: 5234,
        newBarbershops: 847,
        activeSubscriptions: 3521,
        monthlyRevenue: 245890,
        changes: {
            totalBarbershops: 15,
            newBarbershops: 23,
            activeSubscriptions: 12,
            monthlyRevenue: 18
        }
    };
}

// Get recent barbershops
function getRecentBarbershops() {
    return [
        {
            id: 1,
            name: 'Barbearia Classic',
            email: 'classic@email.com',
            plan: 'professional',
            status: 'active',
            date: '28/02/2026',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
        },
        {
            id: 2,
            name: 'Studio Male',
            email: 'studiomale@email.com',
            plan: 'free',
            status: 'active',
            date: '28/02/2026',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
        },
        {
            id: 3,
            name: 'Barbearia Premium',
            email: 'premium@email.com',
            plan: 'enterprise',
            status: 'active',
            date: '27/02/2026',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
        }
    ];
}

// Get recent payments
function getRecentPayments() {
    return [
        {
            id: 1,
            barbershop: 'Barbearia Classic',
            amount: 89.00,
            status: 'paid',
            date: '28/02/2026',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
        },
        {
            id: 2,
            barbershop: 'Barbearia Premium',
            amount: 199.00,
            status: 'paid',
            date: '27/02/2026',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
        },
        {
            id: 3,
            barbershop: 'Studio Male',
            amount: 49.00,
            status: 'pending',
            date: '27/02/2026',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
        }
    ];
}

// Get system status
function getSystemStatus() {
    return {
        api: 'online',
        database: 'online',
        storage: 'online',
        cdn: 'online',
        cpu: 45,
        ram: 62,
        disk: 34
    };
}

// Render barbershops table
function renderBarbershopsTable() {
    const tbody = document.querySelector('.table-card:first-child .admin-table tbody');
    if (!tbody) return;
    
    const barbershops = getRecentBarbershops();
    
    tbody.innerHTML = barbershops.map(shop => `
        <tr>
            <td>
                <div class="user-cell">
                    <img src="${shop.image}" alt="${shop.name}">
                    <div>
                        <span class="user-name">${shop.name}</span>
                        <span class="user-email">${shop.email}</span>
                    </div>
                </div>
            </td>
            <td><span class="plan-badge ${shop.plan === 'free' ? 'free' : shop.plan === 'professional' ? 'professional' : 'enterprise'}">${shop.plan === 'free' ? 'Iniciante' : shop.plan === 'professional' ? 'Profissional' : 'Enterprise'}</span></td>
            <td><span class="status-badge ${shop.status}">${shop.status === 'active' ? 'Ativo' : 'Inativo'}</span></td>
            <td>${shop.date}</td>
            <td>
                <button class="action-btn" title="Ver" onclick="viewBarbershop(${shop.id})"><i class="fa-solid fa-eye"></i></button>
                <button class="action-btn" title="Editar" onclick="editBarbershop(${shop.id})"><i class="fa-solid fa-pen"></i></button>
            </td>
        </tr>
    `).join('');
}

// Render payments table
function renderPaymentsTable() {
    const tbody = document.querySelector('.table-card:nth-child(2) .admin-table tbody');
    if (!tbody) return;
    
    const payments = getRecentPayments();
    
    tbody.innerHTML = payments.map(payment => `
        <tr>
            <td>
                <div class="user-cell">
                    <img src="${payment.image}" alt="${payment.barbershop}">
                    <span class="user-name">${payment.barbershop}</span>
                </div>
            </td>
            <td>R$ ${payment.amount.toFixed(2).replace('.', ',')}</td>
            <td><span class="status-badge ${payment.status === 'paid' ? 'active' : 'pending'}">${payment.status === 'paid' ? 'Pago' : 'Pendente'}</span></td>
            <td>${payment.date}</td>
        </tr>
    `).join('');
}

// Render system status
function renderSystemStatus() {
    const status = getSystemStatus();
    
    // Update system badges
    const systemItems = document.querySelectorAll('.system-item');
    if (systemItems.length >= 4) {
        systemItems[0].querySelector('.system-badge').textContent = status.api === 'online' ? 'Online' : 'Offline';
        systemItems[0].querySelector('.system-badge').className = 'system-badge ' + status.api;
        
        systemItems[1].querySelector('.system-badge').textContent = status.database === 'online' ? 'Online' : 'Offline';
        systemItems[1].querySelector('.system-badge').className = 'system-badge ' + status.database;
        
        systemItems[2].querySelector('.system-badge').textContent = status.storage === 'online' ? 'Online' : 'Offline';
        systemItems[2].querySelector('.system-badge').className = 'system-badge ' + status.storage;
        
        systemItems[3].querySelector('.system-badge').textContent = status.cdn === 'online' ? 'Online' : 'Offline';
        systemItems[3].querySelector('.system-badge').className = 'system-badge ' + status.cdn;
    }
    
    // Update server stats
    const serverStats = document.querySelectorAll('.server-stat');
    if (serverStats.length >= 3) {
        serverStats[0].querySelector('.progress-fill').style.width = status.cpu + '%';
        serverStats[0].querySelector('span:last-child').textContent = status.cpu + '%';
        
        serverStats[1].querySelector('.progress-fill').style.width = status.ram + '%';
        serverStats[1].querySelector('span:last-child').textContent = status.ram + '%';
        
        serverStats[2].querySelector('.progress-fill').style.width = status.disk + '%';
        serverStats[2].querySelector('span:last-child').textContent = status.disk + '%';
    }
}

// View barbershop
function viewBarbershop(id) {
    Swal.fire({
        icon: 'info',
        title: 'Visualizar Barbearia',
        text: 'ID: ' + id,
        confirmButtonColor: '#d4a574'
    });
}

// Edit barbershop
function editBarbershop(id) {
    Swal.fire({
        icon: 'info',
        title: 'Editar Barbearia',
        text: 'ID: ' + id,
        confirmButtonColor: '#d4a574'
    });
}

// Quick actions
function handleQuickAction(action) {
    const titles = {
        'new-barbershop': 'Nova Barbearia',
        'send-email': 'Enviar Email',
        'notification': 'Notificação',
        'export': 'Exportar Dados'
    };
    
    Swal.fire({
        icon: 'info',
        title: titles[action] || 'Ação',
        text: 'Funcionalidade em desenvolvimento',
        confirmButtonColor: '#d4a574'
    });
}

// Initialize admin dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (!isAdmin()) {
        // Redirect to login or show message
        console.log('Admin access required');
    }
    
    // Render tables
    renderBarbershopsTable();
    renderPaymentsTable();
    renderSystemStatus();
});
