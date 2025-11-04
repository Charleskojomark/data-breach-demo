// auth.js - Authentication and breach detection

// Login function with breach detection
function login(identifier, password, role) {
    const users = getUsers();
    
    // Find user by email or username
    const user = users.find(u => 
        (u.email === identifier || u.username === identifier) &&
        (role === 'admin' ? u.userRole === 'Admin' : u.userRole !== 'Admin')
    );
    
    // Check if user exists
    if (!user) {
        return {
            success: false,
            message: 'Invalid credentials. User not found.'
        };
    }
    
    // Check if account is locked
    if (user.status === 'locked') {
        return {
            success: false,
            message: 'Account is locked due to multiple failed login attempts. Please contact administrator.'
        };
    }
    
    // Check password
    if (user.password !== password) {
        // Increment failed attempts
        const failedCount = incrementFailedAttempts(identifier);
        
        // Log failed attempt
        const ipAddress = generateIP();
        addLoginLog({
            networkId: user.networkId,
            ruleId: '1001',
            alertMessage: 'Failed Login Attempt - Invalid Password',
            alertAction: 'Denied',
            userName: user.name,
            ipAddress: ipAddress,
            success: false
        });
        
        // Check if this is the 3rd failed attempt
        if (failedCount >= 3) {
            // Lock account
            lockAccount(user.id);
            
            // Create security alert
            addSecurityAlert({
                networkId: user.networkId,
                ruleId: '1001',
                severity: 'Critical',
                alertMessage: 'Potential Brute Force Attack - Multiple Failed Login Attempts',
                alertAction: 'Block - Account Temporarily Locked',
                userName: user.name
            });
            
            return {
                success: false,
                message: 'Account locked due to multiple failed login attempts. Please contact administrator.'
            };
        }
        
        return {
            success: false,
            message: `Invalid password. ${3 - failedCount} attempt(s) remaining before account lock.`
        };
    }
    
    // Successful login
    const ipAddress = generateIP();
    
    // Reset failed attempts
    resetFailedAttempts(identifier);
    
    // Check for unusual time
    const currentTime = getCurrentDateTime();
    if (isUnusualTime(currentTime)) {
        addSecurityAlert({
            networkId: user.networkId,
            ruleId: '1004',
            severity: 'Warning',
            alertMessage: 'Unusual Login Time Detected - Off-Hours Access',
            alertAction: 'Monitor - Flagged for Review',
            userName: user.name
        });
    }
    
    // Check for multiple locations
    if (detectMultipleLocations(user.networkId, ipAddress)) {
        addSecurityAlert({
            networkId: user.networkId,
            ruleId: '1003',
            severity: 'Warning',
            alertMessage: 'Suspicious Activity - Login from Multiple Locations',
            alertAction: 'Monitor - Flagged for Review',
            userName: user.name
        });
    }
    
    // Log successful login
    addLoginLog({
        networkId: user.networkId,
        ruleId: '1002',
        alertMessage: 'Authenticated Successfully',
        alertAction: 'Access Allowed',
        userName: user.name,
        ipAddress: ipAddress,
        success: true
    });
    
    // Set session
    setCurrentSession(user);
    
    return {
        success: true,
        message: 'Login successful',
        user: user
    };
}

// Logout function
function logout() {
    const currentUser = getCurrentSession();
    
    if (currentUser) {
        addSystemLog({
            eventType: 'Logout',
            user: currentUser.name,
            description: `User logged out: ${currentUser.name}`,
            ipAddress: generateIP()
        });
    }
    
    clearSession();
}

// Check session and redirect if not authenticated
function checkSession(requiredRole = null) {
    const currentUser = getCurrentSession();
    
    if (!currentUser) {
        return false;
    }
    
    // Check role if specified
    if (requiredRole === 'admin' && currentUser.userRole !== 'Admin') {
        return false;
    }
    
    if (requiredRole === 'user' && currentUser.userRole === 'Admin') {
        return false;
    }
    
    return true;
}

// Change password
function changePassword(userId, currentPassword, newPassword) {
    const users = getUsers();
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return {
            success: false,
            message: 'User not found'
        };
    }
    
    if (user.password !== currentPassword) {
        return {
            success: false,
            message: 'Current password is incorrect'
        };
    }
    
    if (newPassword.length < 6) {
        return {
            success: false,
            message: 'Password must be at least 6 characters'
        };
    }
    
    // Update password
    updateUser(userId, { password: newPassword });
    
    addSystemLog({
        eventType: 'Password Change',
        user: user.name,
        description: `Password changed for user: ${user.name}`,
        ipAddress: generateIP()
    });
    
    return {
        success: true,
        message: 'Password changed successfully'
    };
}

// Verify admin access
function verifyAdminAccess() {
    const currentUser = getCurrentSession();
    return currentUser && currentUser.userRole === 'Admin';
}

// Get current user info
function getCurrentUserInfo() {
    return getCurrentSession();
}
