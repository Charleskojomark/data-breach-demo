================================================================================
    DATA BREACH MONITORING AND NOTIFICATION SYSTEM - DEMO APPLICATION
================================================================================

PROJECT OVERVIEW
----------------
This is a fully functional demo website for a Data Breach Monitoring and 
Notification System. It monitors user login activities, detects suspicious 
behavior, tracks security events, and sends real-time alerts to administrators.

TECHNOLOGY STACK
----------------
- Frontend: HTML5, CSS3, Vanilla JavaScript
- Storage: LocalStorage (browser-based database)
- No frameworks or external libraries required
- Responsive design for desktop and mobile devices

FEATURES
--------
1. DUAL LOGIN SYSTEM
   - Separate portals for Admin and Regular Users
   - Failed login tracking with automatic account locking
   - Brute force attack detection (3 failed attempts)
   - Session management

2. ADMIN DASHBOARD
   - Real-time security monitoring
   - User management (add, delete, unlock accounts)
   - Network traffic analysis
   - Security breach alerts
   - Comprehensive security logs
   - Export functionality

3. USER DASHBOARD
   - Personal profile management
   - Login history tracking
   - Password change functionality
   - Activity monitoring

4. INTELLIGENT BREACH DETECTION
   - Failed login attempt tracking
   - Brute force attack detection
   - Unusual time access detection (12 AM - 5 AM)
   - Multiple location detection
   - Real-time alert generation

INSTALLATION INSTRUCTIONS
--------------------------
1. Extract all files to a folder on your computer

2. Ensure the following file structure:
   /data-breach-monitoring-system/
     index.html
     admin-login.html
     user-login.html
     admin-dashboard.html
     user-dashboard.html
     /css/
       styles.css
     /js/
       storage.js
       utils.js
       auth.js
       app.js
     README.txt

3. Open index.html in a modern web browser (Chrome, Firefox, Edge, Safari)

4. The system will automatically initialize with sample data on first load

DEMO CREDENTIALS
----------------
ADMIN LOGIN:
  Email: admin@system.com
  Password: admin123

REGULAR USER LOGINS (any of these):
  Email: john.okafor@company.com
  Password: user123

  Email: ada.nwosu@company.com
  Password: user123

  Email: chidi.eze@company.com
  Password: user123

  Email: ngozi.okeke@company.com
  Password: user123

  Email: emeka.williams@company.com
  Password: user123

  Email: blessing.adeyemi@company.com
  Password: user123

  Email: tunde.balogun@company.com
  Password: user123

USAGE GUIDE
-----------
1. LANDING PAGE
   - Choose between Admin Login or User Login
   - View system features and overview

2. ADMIN PORTAL
   a) Dashboard Overview
      - View total users, alerts, failed logins, and active sessions
      - Monitor security status
      - View recent activity feed

   b) Network Users Management
      - View all registered users
      - Add new users with the "Add New User" button
      - Delete users (with confirmation)
      - Unlock locked accounts
      - Search users by name, email, or network ID

   c) Network Traffic Report
      - View all login attempts (successful and failed)
      - Filter by: All, Today, Failed Only, Success Only
      - Export traffic data to text file
      - View detailed information: Alert ID, Network ID, Timestamp, Rule ID, etc.

   d) Security Breaches & Alerts
      - View all security incidents
      - Filter by severity: Critical, Warning, Info
      - Clear all alerts
      - Monitor unresolved alerts

   e) Security Logs
      - Comprehensive system activity log
      - Search by user, event type, or description
      - Filter by date range
      - Pagination for large datasets (20 entries per page)

3. USER PORTAL
   a) Dashboard
      - View personal profile information
      - See recent login history
      - Monitor account status

   b) My Profile
      - Edit phone number and address
      - Change password (requires current password)
      - View account details

   c) My Activity
      - View personal login history
      - Monitor successful and failed login attempts
      - Track IP addresses

SECURITY FEATURES
-----------------
1. BRUTE FORCE PROTECTION
   - Tracks failed login attempts per user
   - Automatically locks account after 3 failed attempts
   - Generates critical security alert
   - Admin can unlock accounts

2. UNUSUAL TIME DETECTION
   - Flags logins between 12 AM - 5 AM
   - Creates warning-level alert
   - Monitors off-hours access

3. MULTIPLE LOCATION DETECTION
   - Detects logins from different IP addresses within 5 minutes
   - Flags suspicious activity
   - Creates warning-level alert

4. COMPREHENSIVE LOGGING
   - All login attempts logged (successful and failed)
   - System events tracked (user registration, deletion, updates)
   - Security alerts stored with severity levels
   - Timestamps and IP addresses recorded

DATA STRUCTURE
--------------
The system uses LocalStorage with the following keys:

1. users - Array of user objects
   - id, name, address, phone, email, username, password
   - networkId (5-digit), userRole, dateRegistered, timeRegistered, status

2. loginLogs - Array of login attempt records
   - alertId, networkId, timestamp, ruleId, alertMessage
   - alertAction, userName, ipAddress, success

3. securityAlerts - Array of security breach alerts
   - alertId, networkId, timestamp, ruleId, severity
   - alertMessage, alertAction, userName, resolved

4. systemLogs - Array of all system activities
   - id, timestamp, eventType, user, description, ipAddress

5. currentSession - Currently logged-in user object

6. failedAttempts - Object tracking failed login counts

RULE IDs
--------
1001 - Failed Login / Brute Force Attack
1002 - Successful Authentication
1003 - Multiple Location Access
1004 - Unusual Time Access
1005 - High Volume Login Attempts (DDoS)

TESTING THE SYSTEM
------------------
1. TEST BRUTE FORCE DETECTION:
   - Go to User Login
   - Enter: john.okafor@company.com
   - Enter wrong password 3 times
   - Account will be locked
   - Login as admin to see the critical alert
   - Unlock the account from Network Users section

2. TEST NORMAL LOGIN:
   - Use any demo credentials
   - Login successfully
   - Check Network Traffic to see the log entry
   - View your activity in the user dashboard

3. TEST USER MANAGEMENT:
   - Login as admin
   - Go to Network Users
   - Add a new user
   - Search for users
   - Delete a user (with confirmation)

4. TEST EXPORT FUNCTIONALITY:
   - Go to Network Traffic
   - Click Export button
   - File will download with all traffic data

5. TEST FILTERING:
   - Use filter buttons in Network Traffic and Security Breaches
   - Apply date filters in Security Logs
   - Use search functionality

BROWSER COMPATIBILITY
---------------------
- Google Chrome (recommended)
- Mozilla Firefox
- Microsoft Edge
- Safari
- Opera

Minimum browser versions:
- Chrome 60+
- Firefox 55+
- Edge 79+
- Safari 12+

CLEARING DATA
-------------
To reset the system and start fresh:
1. Open browser Developer Tools (F12)
2. Go to Application/Storage tab
3. Click "Local Storage"
4. Select your domain
5. Click "Clear All"
6. Refresh the page

The system will reinitialize with default sample data.

RESPONSIVE DESIGN
-----------------
The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

On mobile devices:
- Sidebar becomes a slide-out menu
- Tables scroll horizontally
- Cards stack vertically
- Touch-friendly buttons

TROUBLESHOOTING
---------------
1. "Data not loading"
   - Clear browser cache and localStorage
   - Refresh the page
   - Check browser console for errors

2. "Login not working"
   - Verify you're using correct credentials
   - Check if account is locked (try admin login to unlock)
   - Clear localStorage and reinitialize

3. "Export not working"
   - Check browser popup blocker settings
   - Ensure browser allows file downloads
   - Try a different browser

4. "Sidebar not showing on mobile"
   - Click the menu toggle button (☰)
   - Ensure JavaScript is enabled

LIMITATIONS
-----------
- Data is stored in browser localStorage (not persistent across devices)
- No actual network communication or server-side processing
- IP addresses are randomly generated for demonstration
- Maximum localStorage size varies by browser (typically 5-10MB)
- Data is cleared if browser cache is cleared

EDUCATIONAL PURPOSE
-------------------
This is a demo system for educational and research purposes. It demonstrates:
- Cybersecurity monitoring concepts
- Breach detection algorithms
- User authentication and session management
- Real-time alert systems
- Security logging and auditing

For production use, implement:
- Server-side authentication
- Database storage
- Encrypted passwords (hashing)
- HTTPS/SSL
- Rate limiting
- CSRF protection
- XSS prevention
- Input sanitization

CREDITS
-------
Developed as an academic research demonstration for Data Breach Monitoring
and Notification Systems.

Version: 1.0
Date: November 2024

SUPPORT
-------
For issues or questions about this demo system, refer to the documentation
or check the browser console for error messages.

================================================================================
                        END OF README
================================================================================
