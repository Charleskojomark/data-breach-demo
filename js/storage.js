// storage.js - LocalStorage data management

// Initialize data on first load
function initializeData() {
    if (!localStorage.getItem('dataInitialized')) {
        // Initialize users
        const users = [
            {
                id: 'admin-001',
                name: 'System Administrator',
                address: 'System Admin Office, HQ Building',
                phone: '+234-800-000-0001',
                email: 'admin@system.com',
                username: 'admin',
                password: 'admin123',
                networkId: '10001',
                userRole: 'Admin',
                dateRegistered: '2024-01-01',
                timeRegistered: '09:00:00',
                status: 'active'
            },
            {
                id: 'user-001',
                name: 'John Okafor',
                address: '123 Lagos Street, Lagos, Nigeria',
                phone: '+234-800-000-0002',
                email: 'john.okafor@company.com',
                username: 'john.okafor',
                password: 'user123',
                networkId: generateNetworkId(),
                userRole: 'Employee',
                dateRegistered: '2024-01-15',
                timeRegistered: '10:30:00',
                status: 'active'
            },
            {
                id: 'user-002',
                name: 'Ada Nwosu',
                address: '456 Abuja Avenue, Abuja, Nigeria',
                phone: '+234-800-000-0003',
                email: 'ada.nwosu@company.com',
                username: 'ada.nwosu',
                password: 'user123',
                networkId: generateNetworkId(),
                userRole: 'Manager',
                dateRegistered: '2024-01-20',
                timeRegistered: '11:15:00',
                status: 'active'
            },
            {
                id: 'user-003',
                name: 'Chidi Eze',
                address: '789 Port Harcourt Road, Port Harcourt, Nigeria',
                phone: '+234-800-000-0004',
                email: 'chidi.eze@company.com',
                username: 'chidi.eze',
                password: 'user123',
                networkId: generateNetworkId(),
                userRole: 'Employee',
                dateRegistered: '2024-02-01',
                timeRegistered: '09:45:00',
                status: 'active'
            },
            {
                id: 'user-004',
                name: 'Ngozi Okeke',
                address: '321 Enugu Street, Enugu, Nigeria',
                phone: '+234-800-000-0005',
                email: 'ngozi.okeke@company.com',
                username: 'ngozi.okeke',
                password: 'user123',
                networkId: generateNetworkId(),
                userRole: 'Guest',
                dateRegistered: '2024-02-10',
                timeRegistered: '14:20:00',
                status: 'active'
            },
            {
                id: 'user-005',
                name: 'Emeka Williams',
                address: '654 Ibadan Close, Ibadan, Nigeria',
                phone: '+234-800-000-0006',
                email: 'emeka.williams@company.com',
                username: 'emeka.williams',
                password: 'user123',
                networkId: generateNetworkId(),
                userRole: 'Employee',
                dateRegistered: '2024-02-15',
                timeRegistered: '10:00:00',
                status: 'active'
            },
            {
                id: 'user-006',
                name: 'Blessing Adeyemi',
                address: '987 Kano Road, Kano, Nigeria',
                phone: '+234-800-000-0007',
                email: 'blessing.adeyemi@company.com',
                username: 'blessing.adeyemi',
                password: 'user123',
                networkId: generateNetworkId(),
                userRole: 'Manager',
                dateRegistered: '2024-03-01',
                timeRegistered: '11:30:00',
                status: 'active'
            },
            {
                id: 'user-007',
                name: 'Tunde Balogun',
                address: '147 Benin Street, Benin City, Nigeria',
                phone: '+234-800-000-0008',
                email: 'tunde.balogun@company.com',
                username: 'tunde.balogun',
                password: 'user123',
                networkId: generateNetworkId(),
                userRole: 'Guest',
                dateRegistered: '2024-03-10',
                timeRegistered: '15:45:00',
                status: 'active'
            }
        ];

        // Initialize login logs with historical data
        const loginLogs = [];
        let alertIdCounter = 1;

        // Generate some historical logs
        const dates = [
            '2024-11-01', '2024-11-02', '2024-11-03', '2024-11-04'
        ];
        
        users.forEach((user, index) => {
            if (user.userRole !== 'Admin') {
                // Add some successful logins
                for (let i = 0; i < 3; i++) {
                    loginLogs.push({
                        alertId: alertIdCounter++,
                        networkId: user.networkId,
                        timestamp: `${dates[i % dates.length]} ${10 + i}:${15 + i * 5}:00`,
                        ruleId: '1002',
                        alertMessage: 'Authenticated Successfully',
                        alertAction: 'Access Allowed',
                        userName: user.name,
                        ipAddress: generateIP(),
                        success: true
                    });
                }

                // Add some failed attempts for variety
                if (index % 2 === 0) {
                    loginLogs.push({
                        alertId: alertIdCounter++,
                        networkId: user.networkId,
                        timestamp: `${dates[1]} ${14 + index}:30:00`,
                        ruleId: '1001',
                        alertMessage: 'Failed Login Attempt - Invalid Password',
                        alertAction: 'Denied',
                        userName: user.name,
                        ipAddress: generateIP(),
                        success: false
                    });
                }
            }
        });

        // Initialize security alerts
        const securityAlerts = [
            {
                alertId: 1,
                networkId: users[3].networkId,
                timestamp: '2024-11-03 14:30:00',
                ruleId: '1001',
                severity: 'Critical',
                alertMessage: 'Potential Brute Force Attack - Multiple Failed Login Attempts',
                alertAction: 'Block - Account Temporarily Locked',
                userName: users[3].name,
                resolved: false
            },
            {
                alertId: 2,
                networkId: users[5].networkId,
                timestamp: '2024-11-02 02:15:00',
                ruleId: '1004',
                severity: 'Warning',
                alertMessage: 'Unusual Login Time Detected - Off-Hours Access',
                alertAction: 'Monitor - Flagged for Review',
                userName: users[5].name,
                resolved: false
            },
            {
                alertId: 3,
                networkId: users[1].networkId,
                timestamp: '2024-11-01 10:45:00',
                ruleId: '1003',
                severity: 'Warning',
                alertMessage: 'Suspicious Activity - Login from Multiple Locations',
                alertAction: 'Monitor - Flagged for Review',
                userName: users[1].name,
                resolved: true
            }
        ];

        // Initialize system logs
        const systemLogs = [];
        let logIdCounter = 1;

        users.forEach(user => {
            systemLogs.push({
                id: logIdCounter++,
                timestamp: `${user.dateRegistered} ${user.timeRegistered}`,
                eventType: 'User Registration',
                user: user.name,
                description: `New user registered: ${user.name} (${user.userRole})`,
                ipAddress: generateIP()
            });
        });

        // Add some login events to system logs
        loginLogs.slice(0, 10).forEach(log => {
            systemLogs.push({
                id: logIdCounter++,
                timestamp: log.timestamp,
                eventType: log.success ? 'Successful Login' : 'Failed Login',
                user: log.userName,
                description: log.alertMessage,
                ipAddress: log.ipAddress
            });
        });

        // Save to localStorage
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('loginLogs', JSON.stringify(loginLogs));
        localStorage.setItem('securityAlerts', JSON.stringify(securityAlerts));
        localStorage.setItem('systemLogs', JSON.stringify(systemLogs));
        localStorage.setItem('alertIdCounter', alertIdCounter.toString());
        localStorage.setItem('logIdCounter', logIdCounter.toString());
        localStorage.setItem('failedAttempts', JSON.stringify({}));
        localStorage.setItem('dataInitialized', 'true');
    }
}

// Get functions
function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

function getLoginLogs() {
    const logs = localStorage.getItem('loginLogs');
    return logs ? JSON.parse(logs) : [];
}

function getSecurityAlerts() {
    const alerts = localStorage.getItem('securityAlerts');
    return alerts ? JSON.parse(alerts) : [];
}

function getSystemLogs() {
    const logs = localStorage.getItem('systemLogs');
    return logs ? JSON.parse(logs) : [];
}

function getFailedAttempts() {
    const attempts = localStorage.getItem('failedAttempts');
    return attempts ? JSON.parse(attempts) : {};
}

function getCurrentSession() {
    const session = localStorage.getItem('currentSession');
    return session ? JSON.parse(session) : null;
}

// Set functions
function setCurrentSession(user) {
    localStorage.setItem('currentSession', JSON.stringify(user));
}

function clearSession() {
    localStorage.removeItem('currentSession');
}

// User management
function addUser(userData) {
    const users = getUsers();
    const newUser = {
        id: 'user-' + Date.now(),
        name: userData.name,
        address: userData.address || '',
        phone: userData.phone || '',
        email: userData.email,
        username: userData.username,
        password: userData.password,
        networkId: generateNetworkId(),
        userRole: userData.userRole,
        dateRegistered: getCurrentDate(),
        timeRegistered: getCurrentTime(),
        status: 'active'
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Add system log
    addSystemLog({
        eventType: 'User Registration',
        user: newUser.name,
        description: `New user registered: ${newUser.name} (${newUser.userRole})`,
        ipAddress: generateIP()
    });
    
    return newUser;
}

function updateUser(userId, updates) {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        localStorage.setItem('users', JSON.stringify(users));
        
        addSystemLog({
            eventType: 'User Update',
            user: users[userIndex].name,
            description: `User profile updated: ${users[userIndex].name}`,
            ipAddress: generateIP()
        });
        
        return users[userIndex];
    }
    return null;
}

function deleteUser(userId) {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        const deletedUser = users[userIndex];
        users.splice(userIndex, 1);
        localStorage.setItem('users', JSON.stringify(users));
        
        addSystemLog({
            eventType: 'User Deletion',
            user: deletedUser.name,
            description: `User deleted: ${deletedUser.name}`,
            ipAddress: generateIP()
        });
        
        return true;
    }
    return false;
}

// Login log management
function addLoginLog(logData) {
    const logs = getLoginLogs();
    const alertIdCounter = parseInt(localStorage.getItem('alertIdCounter') || '1');
    
    const newLog = {
        alertId: alertIdCounter,
        networkId: logData.networkId,
        timestamp: getCurrentDateTime(),
        ruleId: logData.ruleId,
        alertMessage: logData.alertMessage,
        alertAction: logData.alertAction,
        userName: logData.userName,
        ipAddress: logData.ipAddress || generateIP(),
        success: logData.success
    };
    
    logs.push(newLog);
    localStorage.setItem('loginLogs', JSON.stringify(logs));
    localStorage.setItem('alertIdCounter', (alertIdCounter + 1).toString());
    
    // Add to system logs
    addSystemLog({
        eventType: logData.success ? 'Successful Login' : 'Failed Login',
        user: logData.userName,
        description: logData.alertMessage,
        ipAddress: newLog.ipAddress
    });
    
    return newLog;
}

// Security alert management
function addSecurityAlert(alertData) {
    const alerts = getSecurityAlerts();
    const alertIdCounter = parseInt(localStorage.getItem('alertIdCounter') || '1');
    
    const newAlert = {
        alertId: alertIdCounter,
        networkId: alertData.networkId,
        timestamp: getCurrentDateTime(),
        ruleId: alertData.ruleId,
        severity: alertData.severity,
        alertMessage: alertData.alertMessage,
        alertAction: alertData.alertAction,
        userName: alertData.userName,
        resolved: false
    };
    
    alerts.push(newAlert);
    localStorage.setItem('securityAlerts', JSON.stringify(alerts));
    localStorage.setItem('alertIdCounter', (alertIdCounter + 1).toString());
    
    // Add to system logs
    addSystemLog({
        eventType: 'Security Alert',
        user: alertData.userName,
        description: alertData.alertMessage,
        ipAddress: generateIP()
    });
    
    return newAlert;
}

function clearAllAlerts() {
    localStorage.setItem('securityAlerts', JSON.stringify([]));
    
    addSystemLog({
        eventType: 'System Action',
        user: 'Administrator',
        description: 'All security alerts cleared',
        ipAddress: generateIP()
    });
}

function resolveAlert(alertId) {
    const alerts = getSecurityAlerts();
    const alertIndex = alerts.findIndex(a => a.alertId === alertId);
    if (alertIndex !== -1) {
        alerts[alertIndex].resolved = true;
        localStorage.setItem('securityAlerts', JSON.stringify(alerts));
        return true;
    }
    return false;
}

// System log management
function addSystemLog(logData) {
    const logs = getSystemLogs();
    const logIdCounter = parseInt(localStorage.getItem('logIdCounter') || '1');
    
    const newLog = {
        id: logIdCounter,
        timestamp: getCurrentDateTime(),
        eventType: logData.eventType,
        user: logData.user,
        description: logData.description,
        ipAddress: logData.ipAddress || generateIP()
    };
    
    logs.push(newLog);
    localStorage.setItem('systemLogs', JSON.stringify(logs));
    localStorage.setItem('logIdCounter', (logIdCounter + 1).toString());
    
    return newLog;
}

// Failed attempts tracking
function incrementFailedAttempts(identifier) {
    const attempts = getFailedAttempts();
    attempts[identifier] = (attempts[identifier] || 0) + 1;
    localStorage.setItem('failedAttempts', JSON.stringify(attempts));
    return attempts[identifier];
}

function resetFailedAttempts(identifier) {
    const attempts = getFailedAttempts();
    delete attempts[identifier];
    localStorage.setItem('failedAttempts', JSON.stringify(attempts));
}

function getFailedAttemptsCount(identifier) {
    const attempts = getFailedAttempts();
    return attempts[identifier] || 0;
}

// Account lock/unlock
function lockAccount(userId) {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        users[userIndex].status = 'locked';
        localStorage.setItem('users', JSON.stringify(users));
        
        addSystemLog({
            eventType: 'Account Locked',
            user: users[userIndex].name,
            description: `Account locked due to multiple failed login attempts`,
            ipAddress: generateIP()
        });
        
        return true;
    }
    return false;
}

function unlockAccount(userId) {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        users[userIndex].status = 'active';
        localStorage.setItem('users', JSON.stringify(users));
        resetFailedAttempts(users[userIndex].email);
        resetFailedAttempts(users[userIndex].username);
        
        addSystemLog({
            eventType: 'Account Unlocked',
            user: users[userIndex].name,
            description: `Account unlocked by administrator`,
            ipAddress: generateIP()
        });
        
        return true;
    }
    return false;
}
