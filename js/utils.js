// utils.js - Utility functions

// Generate random 5-digit network ID
function generateNetworkId() {
    return Math.floor(10000 + Math.random() * 90000).toString();
}

// Generate random IP address
function generateIP() {
    return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

// Get current date in YYYY-MM-DD format
function getCurrentDate() {
    const now = new Date();
    return now.toISOString().split('T')[0];
}

// Get current time in HH:MM:SS format
function getCurrentTime() {
    const now = new Date();
    return now.toTimeString().split(' ')[0];
}

// Get current date and time
function getCurrentDateTime() {
    return `${getCurrentDate()} ${getCurrentTime()}`;
}

// Format date and time for display
function formatDateTime(date, time) {
    if (!date) return 'N/A';
    const dateObj = new Date(`${date}T${time || '00:00:00'}`);
    return dateObj.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Format timestamp
function formatTimestamp(timestamp) {
    if (!timestamp) return 'N/A';
    const dateObj = new Date(timestamp.replace(' ', 'T'));
    return dateObj.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Validate email format
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate phone number (accepts various formats)
function validatePhone(phone) {
    if (!phone) return true; // Phone is optional
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Search/filter array of objects
function searchData(data, searchTerm, fields) {
    if (!searchTerm) return data;
    
    const term = searchTerm.toLowerCase();
    return data.filter(item => {
        return fields.some(field => {
            const value = item[field];
            return value && value.toString().toLowerCase().includes(term);
        });
    });
}

// Filter by date range
function filterByDateRange(data, startDate, endDate, dateField = 'timestamp') {
    if (!startDate && !endDate) return data;
    
    return data.filter(item => {
        const itemDate = new Date(item[dateField].split(' ')[0]);
        
        if (startDate && endDate) {
            return itemDate >= new Date(startDate) && itemDate <= new Date(endDate);
        } else if (startDate) {
            return itemDate >= new Date(startDate);
        } else {
            return itemDate <= new Date(endDate);
        }
    });
}

// Get today's data
function getTodayData(data, dateField = 'timestamp') {
    const today = getCurrentDate();
    return data.filter(item => item[dateField].startsWith(today));
}

// Get data from last 24 hours
function getLast24HoursData(data, dateField = 'timestamp') {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    return data.filter(item => {
        const itemDate = new Date(item[dateField].replace(' ', 'T'));
        return itemDate >= yesterday;
    });
}

// Export data to text file
function exportToFile(data, filename) {
    let content = '';
    
    if (Array.isArray(data) && data.length > 0) {
        // Get headers
        const headers = Object.keys(data[0]);
        content = headers.join('\t') + '\n';
        
        // Add rows
        data.forEach(item => {
            const row = headers.map(header => item[header] || '').join('\t');
            content += row + '\n';
        });
    } else if (typeof data === 'string') {
        content = data;
    }
    
    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Copy to clipboard
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        return true;
    } catch (err) {
        return false;
    } finally {
        document.body.removeChild(textarea);
    }
}

// Show toast notification
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, duration);
}

// Sort table data
function sortTableData(data, field, ascending = true) {
    return data.sort((a, b) => {
        let aVal = a[field];
        let bVal = b[field];
        
        // Handle numbers
        if (!isNaN(aVal) && !isNaN(bVal)) {
            aVal = parseFloat(aVal);
            bVal = parseFloat(bVal);
        }
        
        // Handle dates
        if (field.includes('date') || field.includes('time') || field === 'timestamp') {
            aVal = new Date(aVal.replace(' ', 'T'));
            bVal = new Date(bVal.replace(' ', 'T'));
        }
        
        if (aVal < bVal) return ascending ? -1 : 1;
        if (aVal > bVal) return ascending ? 1 : -1;
        return 0;
    });
}

// Paginate data
function paginateData(data, page, itemsPerPage) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return data.slice(start, end);
}

// Get total pages
function getTotalPages(totalItems, itemsPerPage) {
    return Math.ceil(totalItems / itemsPerPage);
}

// Debounce function for search inputs
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if time is unusual (between 12 AM - 5 AM)
function isUnusualTime(timestamp) {
    const date = new Date(timestamp.replace(' ', 'T'));
    const hour = date.getHours();
    return hour >= 0 && hour < 5;
}

// Detect if login is from different location (different IP within short time)
function detectMultipleLocations(networkId, currentIP) {
    const logs = getLoginLogs();
    const userLogs = logs.filter(log => log.networkId === networkId && log.success);
    
    if (userLogs.length === 0) return false;
    
    // Check last login within 5 minutes
    const now = new Date();
    const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
    
    const recentLogs = userLogs.filter(log => {
        const logDate = new Date(log.timestamp.replace(' ', 'T'));
        return logDate >= fiveMinutesAgo;
    });
    
    // Check if different IP
    if (recentLogs.length > 0) {
        const lastIP = recentLogs[recentLogs.length - 1].ipAddress;
        if (lastIP !== currentIP) {
            return true;
        }
    }
    
    return false;
}

// Generate alert ID
function generateAlertId() {
    const counter = parseInt(localStorage.getItem('alertIdCounter') || '1');
    localStorage.setItem('alertIdCounter', (counter + 1).toString());
    return counter;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Get severity color
function getSeverityColor(severity) {
    switch (severity) {
        case 'Critical':
            return 'danger';
        case 'Warning':
            return 'warning';
        case 'Info':
            return 'info';
        default:
            return 'secondary';
    }
}

// Get status badge class
function getStatusBadgeClass(status) {
    switch (status.toLowerCase()) {
        case 'active':
            return 'badge-success';
        case 'locked':
            return 'badge-danger';
        case 'pending':
            return 'badge-warning';
        default:
            return 'badge-secondary';
    }
}

// Truncate text
function truncateText(text, maxLength) {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Generate random color
function generateRandomColor() {
    const colors = ['#1e3a5f', '#2c5f8d', '#28a745', '#dc3545', '#ffc107', '#17a2b8'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Check if date is today
function isToday(dateString) {
    const today = getCurrentDate();
    return dateString.startsWith(today);
}

// Get time ago string
function getTimeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp.replace(' ', 'T'));
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return formatTimestamp(timestamp);
}
