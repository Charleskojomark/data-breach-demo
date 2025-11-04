// app.js - Main application logic for admin dashboard

// Check authentication on page load
if (!checkSession('admin')) {
    window.location.href = 'admin-login.html';
}

const currentUser = getCurrentSession();
let currentFilter = 'all';
let currentPage = 1;
const itemsPerPage = 20;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Set user info
    document.getElementById('userName').textContent = currentUser.name;
    
    // Load dashboard
    loadDashboard();
    
    // Setup navigation
    setupNavigation();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update alert badge
    updateAlertBadge();
    
    // Auto-refresh dashboard every 30 seconds
    setInterval(() => {
        if (document.querySelector('.nav-item.active').dataset.page === 'dashboard') {
            loadDashboard();
        }
        updateAlertBadge();
    }, 30000);
});

// Setup navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            
            // Update active nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update active section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(page + 'Section').classList.add('active');
            
            // Close mobile menu when item is selected
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
            }
            
            // Update page title and load content
            switch(page) {
                case 'dashboard':
                    document.getElementById('pageTitle').textContent = 'Dashboard Overview';
                    loadDashboard();
                    break;
                case 'users':
                    document.getElementById('pageTitle').textContent = 'Network Users Management';
                    loadUsers();
                    break;
                case 'traffic':
                    document.getElementById('pageTitle').textContent = 'Network Traffic Report';
                    loadTraffic();
                    break;
                case 'breaches':
                    document.getElementById('pageTitle').textContent = 'Security Breaches & Alerts';
                    loadBreaches();
                    break;
                case 'logs':
                    document.getElementById('pageTitle').textContent = 'Security Logs';
                    loadLogs();
                    break;
            }
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            logout();
            window.location.href = 'admin-login.html';
        }
    });
    
    // Menu toggle
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const menuToggle = document.getElementById('menuToggle');
    
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = sidebar.classList.toggle('active');
        
        // Toggle overlay on mobile
        if (window.innerWidth <= 768) {
            if (isActive) {
                sidebarOverlay.classList.add('active');
            } else {
                sidebarOverlay.classList.remove('active');
            }
        }
    });
    
    // Close sidebar when clicking overlay
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        // Only on mobile screens
        if (window.innerWidth <= 768) {
            // Check if click is outside sidebar and not on menu toggle
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
            }
        }
    });
    
    // Prevent sidebar clicks from closing it
    sidebar.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    // Close alert banner
    document.getElementById('closeAlert').addEventListener('click', () => {
        document.getElementById('alertBanner').style.display = 'none';
    });
    
    // Add user button
    document.getElementById('addUserBtn').addEventListener('click', () => {
        openUserModal();
    });
    
    // User modal close
    document.getElementById('closeModal').addEventListener('click', () => {
        closeUserModal();
    });
    
    document.getElementById('cancelBtn').addEventListener('click', () => {
        closeUserModal();
    });
    
    // User form submit
    document.getElementById('userForm').addEventListener('submit', (e) => {
        e.preventDefault();
        handleUserFormSubmit();
    });
    
    // User search
    document.getElementById('userSearch').addEventListener('input', debounce((e) => {
        loadUsers(e.target.value);
    }, 300));
    
    // Traffic filters
    document.querySelectorAll('#trafficSection .filter-buttons button[data-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            loadTraffic();
        });
    });
    
    // Export traffic
    document.getElementById('exportTrafficBtn').addEventListener('click', () => {
        exportTraffic();
    });
    
    // Breach filters
    document.querySelectorAll('#breachesSection .filter-buttons button[data-severity]').forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.severity;
            loadBreaches();
        });
    });
    
    // Clear alerts
    document.getElementById('clearAlertsBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all security alerts?')) {
            clearAllAlerts();
            loadBreaches();
            updateAlertBadge();
            showToast('All alerts cleared', 'success');
        }
    });
    
    // Log filters
    document.getElementById('filterLogsBtn').addEventListener('click', () => {
        loadLogs();
    });
    
    document.getElementById('logSearch').addEventListener('input', debounce(() => {
        loadLogs();
    }, 300));
}

// Load dashboard
function loadDashboard() {
    const users = getUsers();
    const alerts = getSecurityAlerts();
    const logs = getLoginLogs();
    
    // Update stats
    document.getElementById('totalUsers').textContent = users.filter(u => u.userRole !== 'Admin').length;
    document.getElementById('totalAlerts').textContent = getTodayData(alerts).filter(a => !a.resolved).length;
    document.getElementById('failedLogins').textContent = getLast24HoursData(logs).filter(l => !l.success).length;
    document.getElementById('activeUsers').textContent = '1'; // Current session
    
    // Update security status
    const unresolvedAlerts = alerts.filter(a => !a.resolved);
    const statusDiv = document.getElementById('securityStatus');
    
    if (unresolvedAlerts.length === 0) {
        statusDiv.innerHTML = '<span class="status-dot status-success"></span><span class="status-text">System Secure</span>';
    } else if (unresolvedAlerts.some(a => a.severity === 'Critical')) {
        statusDiv.innerHTML = '<span class="status-dot status-danger"></span><span class="status-text">Critical Alerts Detected</span>';
    } else {
        statusDiv.innerHTML = '<span class="status-dot status-warning"></span><span class="status-text">Warnings Present</span>';
    }
    
    // Load recent activity
    const recentLogs = getSystemLogs().slice(-10).reverse();
    const activityDiv = document.getElementById('recentActivity');
    
    if (recentLogs.length > 0) {
        activityDiv.innerHTML = recentLogs.map(log => `
            <div class="activity-item">
                <span class="activity-time">${getTimeAgo(log.timestamp)}</span>
                <span class="activity-desc">${escapeHtml(log.description)}</span>
            </div>
        `).join('');
    } else {
        activityDiv.innerHTML = '<p class="text-muted">No recent activity</p>';
    }
    
    // Show alert banner if there are critical alerts
    const criticalAlerts = unresolvedAlerts.filter(a => a.severity === 'Critical');
    if (criticalAlerts.length > 0) {
        showAlertBanner(`${criticalAlerts.length} critical security alert(s) detected! Check Security Breaches section.`);
    }
}

// Load users
function loadUsers(searchTerm = '') {
    let users = getUsers().filter(u => u.userRole !== 'Admin');
    
    if (searchTerm) {
        users = searchData(users, searchTerm, ['name', 'email', 'networkId', 'phone', 'address']);
    }
    
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${escapeHtml(user.networkId)}</td>
            <td>${escapeHtml(user.name)}</td>
            <td>${escapeHtml(user.email)}</td>
            <td>${escapeHtml(user.phone || 'N/A')}</td>
            <td>${escapeHtml(truncateText(user.address || 'N/A', 30))}</td>
            <td>${escapeHtml(user.userRole)}</td>
            <td>${formatDateTime(user.dateRegistered, user.timeRegistered)}</td>
            <td><span class="badge ${getStatusBadgeClass(user.status)}">${escapeHtml(user.status)}</span></td>
            <td class="action-buttons">
                ${user.status === 'locked' ? 
                    `<button class="btn btn-success btn-sm" onclick="handleUnlockUser('${user.id}')">Unlock</button>` : 
                    ''}
                <button class="btn btn-danger btn-sm" onclick="handleDeleteUser('${user.id}', '${escapeHtml(user.name)}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Load traffic
function loadTraffic() {
    let logs = getLoginLogs();
    
    // Apply filters
    switch(currentFilter) {
        case 'today':
            logs = getTodayData(logs);
            break;
        case 'failed':
            logs = logs.filter(l => !l.success);
            break;
        case 'success':
            logs = logs.filter(l => l.success);
            break;
    }
    
    // Sort by timestamp descending
    logs = logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    const tbody = document.getElementById('trafficTableBody');
    tbody.innerHTML = logs.map(log => `
        <tr>
            <td>${log.alertId}</td>
            <td>${escapeHtml(log.networkId)}</td>
            <td>${escapeHtml(log.userName)}</td>
            <td>${formatTimestamp(log.timestamp)}</td>
            <td>${escapeHtml(log.ruleId)}</td>
            <td>${escapeHtml(log.alertMessage)}</td>
            <td><span class="badge ${log.success ? 'badge-success' : 'badge-danger'}">${escapeHtml(log.alertAction)}</span></td>
            <td>${escapeHtml(log.ipAddress)}</td>
        </tr>
    `).join('');
}

// Load breaches
function loadBreaches() {
    let alerts = getSecurityAlerts();
    
    // Apply severity filter
    if (currentFilter !== 'all') {
        alerts = alerts.filter(a => a.severity === currentFilter);
    }
    
    // Sort by timestamp descending
    alerts = alerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    const tbody = document.getElementById('breachesTableBody');
    tbody.innerHTML = alerts.map(alert => `
        <tr>
            <td>${alert.alertId}</td>
            <td>${escapeHtml(alert.networkId)}</td>
            <td>${escapeHtml(alert.userName)}</td>
            <td>${formatTimestamp(alert.timestamp)}</td>
            <td><span class="badge badge-${getSeverityColor(alert.severity)}">${escapeHtml(alert.severity)}</span></td>
            <td>${escapeHtml(alert.ruleId)}</td>
            <td>${escapeHtml(alert.alertMessage)}</td>
            <td>${escapeHtml(alert.alertAction)}</td>
            <td><span class="badge ${alert.resolved ? 'badge-success' : 'badge-warning'}">${alert.resolved ? 'Resolved' : 'Active'}</span></td>
        </tr>
    `).join('');
}

// Load logs
function loadLogs() {
    let logs = getSystemLogs();
    const searchTerm = document.getElementById('logSearch').value;
    const startDate = document.getElementById('logDateStart').value;
    const endDate = document.getElementById('logDateEnd').value;
    
    // Apply search
    if (searchTerm) {
        logs = searchData(logs, searchTerm, ['user', 'description', 'eventType']);
    }
    
    // Apply date filter
    if (startDate || endDate) {
        logs = filterByDateRange(logs, startDate, endDate, 'timestamp');
    }
    
    // Sort by timestamp descending
    logs = logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Paginate
    const totalPages = getTotalPages(logs.length, itemsPerPage);
    const paginatedLogs = paginateData(logs, currentPage, itemsPerPage);
    
    const tbody = document.getElementById('logsTableBody');
    tbody.innerHTML = paginatedLogs.map(log => `
        <tr>
            <td>${log.id}</td>
            <td>${formatTimestamp(log.timestamp)}</td>
            <td>${escapeHtml(log.eventType)}</td>
            <td>${escapeHtml(log.user)}</td>
            <td>${escapeHtml(log.description)}</td>
            <td>${escapeHtml(log.ipAddress)}</td>
        </tr>
    `).join('');
    
    // Update pagination
    renderPagination(totalPages);
}

// Render pagination
function renderPagination(totalPages) {
    const paginationDiv = document.getElementById('logsPagination');
    
    if (totalPages <= 1) {
        paginationDiv.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // Previous button
    html += `<button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">Previous</button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            html += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            html += '<span>...</span>';
        }
    }
    
    // Next button
    html += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Next</button>`;
    
    paginationDiv.innerHTML = html;
}

// Change page
function changePage(page) {
    currentPage = page;
    loadLogs();
}

// Update alert badge
function updateAlertBadge() {
    const alerts = getSecurityAlerts().filter(a => !a.resolved);
    const badge = document.getElementById('alertBadge');
    badge.textContent = alerts.length;
    badge.style.display = alerts.length > 0 ? 'inline-block' : 'none';
}

// Show alert banner
function showAlertBanner(message) {
    const banner = document.getElementById('alertBanner');
    document.getElementById('alertText').textContent = message;
    banner.style.display = 'flex';
}

// User modal functions
function openUserModal() {
    document.getElementById('userModal').classList.add('active');
    document.getElementById('modalTitle').textContent = 'Add New User';
    document.getElementById('userForm').reset();
}

function closeUserModal() {
    document.getElementById('userModal').classList.remove('active');
}

function handleUserFormSubmit() {
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const username = document.getElementById('userUsername').value;
    const password = document.getElementById('userPassword').value;
    const phone = document.getElementById('userPhone').value;
    const address = document.getElementById('userAddress').value;
    const userRole = document.getElementById('userRole').value;
    
    // Validate
    if (!validateEmail(email)) {
        showToast('Invalid email format', 'error');
        return;
    }
    
    if (phone && !validatePhone(phone)) {
        showToast('Invalid phone number', 'error');
        return;
    }
    
    // Check for duplicate email/username
    const users = getUsers();
    if (users.some(u => u.email === email)) {
        showToast('Email already exists', 'error');
        return;
    }
    
    if (users.some(u => u.username === username)) {
        showToast('Username already exists', 'error');
        return;
    }
    
    // Add user
    addUser({
        name,
        email,
        username,
        password,
        phone,
        address,
        userRole
    });
    
    closeUserModal();
    loadUsers();
    showToast('User added successfully', 'success');
}

// Handle delete user
function handleDeleteUser(userId, userName) {
    if (confirm(`Are you sure you want to delete user: ${userName}?`)) {
        deleteUser(userId);
        loadUsers();
        showToast('User deleted successfully', 'success');
    }
}

// Handle unlock user
function handleUnlockUser(userId) {
    unlockAccount(userId);
    loadUsers();
    showToast('User account unlocked', 'success');
}

// Export traffic
function exportTraffic() {
    const logs = getLoginLogs();
    const filename = `network_traffic_${getCurrentDate()}.txt`;
    exportToFile(logs, filename);
    showToast('Traffic report exported', 'success');
}
