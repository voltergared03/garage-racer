// Admin Panel JavaScript

// Constants
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'password'
};

const STORAGE_KEYS = {
    REQUESTS: 'garageRacerRequests',
    IS_LOGGED_IN: 'garageRacerAdminLoggedIn'
};

// Elements
const loginContainer = document.getElementById('loginContainer');
const adminPanel = document.getElementById('adminPanel');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const logoutBtn = document.getElementById('logoutBtn');
const refreshBtn = document.getElementById('refreshBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const requestsContainer = document.getElementById('requestsContainer');
const totalRequestsEl = document.getElementById('totalRequests');
const processedRequestsEl = document.getElementById('processedRequests');
const newRequestsEl = document.getElementById('newRequests');

// Check if already logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN);
    if (isLoggedIn === 'true') {
        showAdminPanel();
    }
}

// Login handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        localStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, 'true');
        showAdminPanel();
    } else {
        loginError.textContent = 'Невірний логін або пароль';
        setTimeout(() => {
            loginError.textContent = '';
        }, 3000);
    }
});

// Logout handler
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.IS_LOGGED_IN);
    showLoginForm();
});

// Show/Hide panels
function showAdminPanel() {
    loginContainer.style.display = 'none';
    adminPanel.style.display = 'block';
    loadRequests();
}

function showLoginForm() {
    loginContainer.style.display = 'flex';
    adminPanel.style.display = 'none';
    loginForm.reset();
}

// Load requests from localStorage
function loadRequests() {
    const requests = getRequests();
    updateStats(requests);
    displayRequests(requests);
}

// Get requests from localStorage
function getRequests() {
    const data = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    return data ? JSON.parse(data) : [];
}

// Save requests to localStorage
function saveRequests(requests) {
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
}

// Update statistics
function updateStats(requests) {
    const total = requests.length;
    const processed = requests.filter(r => r.status === 'processed').length;
    const newReqs = requests.filter(r => r.status === 'new').length;
    
    totalRequestsEl.textContent = total;
    processedRequestsEl.textContent = processed;
    newRequestsEl.textContent = newReqs;
}

// Display requests
function displayRequests(requests) {
    if (requests.length === 0) {
        requestsContainer.innerHTML = `
            <div class="empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M9 11H3v2h6m-6 4h6v2H3m10 0h8v-2h-8m8-4h-8v-2h8M3 7h18v2H3m0 0V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"></path>
                </svg>
                <p>Немає заявок</p>
            </div>
        `;
        return;
    }
    
    // Sort by date (newest first)
    requests.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    requestsContainer.innerHTML = requests.map(request => createRequestCard(request)).join('');
    
    // Add event listeners
    requests.forEach(request => {
        const markBtn = document.getElementById(`mark-${request.id}`);
        const deleteBtn = document.getElementById(`delete-${request.id}`);
        
        if (markBtn) {
            markBtn.addEventListener('click', () => markAsProcessed(request.id));
        }
        
        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => deleteRequest(request.id));
        }
    });
}

// Create request card HTML
function createRequestCard(request) {
    const isProcessed = request.status === 'processed';
    const statusClass = isProcessed ? 'status-processed' : 'status-new';
    const statusText = isProcessed ? 'Оброблено' : 'Нова';
    const cardClass = isProcessed ? 'request-card processed' : 'request-card';
    
    const formattedDate = new Date(request.date).toLocaleString('uk-UA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    return `
        <div class="${cardClass}">
            <div class="request-header">
                <div class="request-info">
                    <h3>${request.name}</h3>
                    <div class="request-date">${formattedDate}</div>
                </div>
                <span class="request-status ${statusClass}">${statusText}</span>
            </div>
            
            <div class="request-details">
                <div class="detail-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    <div class="detail-content">
                        <div class="detail-label">Телефон</div>
                        <div class="detail-value">${request.phone}</div>
                    </div>
                </div>
                
                <div class="detail-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <div class="detail-content">
                        <div class="detail-label">Email</div>
                        <div class="detail-value">${request.email || 'Не вказано'}</div>
                    </div>
                </div>
                
                ${request.service ? `
                <div class="detail-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                    </svg>
                    <div class="detail-content">
                        <div class="detail-label">Послуга</div>
                        <div class="detail-value">${request.service}</div>
                    </div>
                </div>
                ` : ''}
                
                ${request.message ? `
                <div class="detail-item" style="grid-column: 1 / -1;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <div class="detail-content">
                        <div class="detail-label">Повідомлення</div>
                        <div class="detail-value">${request.message}</div>
                    </div>
                </div>
                ` : ''}
            </div>
            
            <div class="request-actions">
                <button id="mark-${request.id}" class="btn-success" ${isProcessed ? 'disabled' : ''}>
                    ${isProcessed ? 'Оброблено' : 'Відмітити як оброблено'}
                </button>
                <button id="delete-${request.id}" class="btn-danger">Видалити</button>
            </div>
        </div>
    `;
}

// Mark request as processed
function markAsProcessed(id) {
    const requests = getRequests();
    const request = requests.find(r => r.id === id);
    
    if (request) {
        request.status = 'processed';
        saveRequests(requests);
        loadRequests();
    }
}

// Delete request
function deleteRequest(id) {
    if (confirm('Видалити цю заявку?')) {
        const requests = getRequests();
        const filtered = requests.filter(r => r.id !== id);
        saveRequests(filtered);
        loadRequests();
    }
}

// Clear all requests
clearAllBtn.addEventListener('click', () => {
    if (confirm('Видалити всі заявки? Цю дію не можна скасувати.')) {
        localStorage.removeItem(STORAGE_KEYS.REQUESTS);
        loadRequests();
    }
});

// Refresh
refreshBtn.addEventListener('click', () => {
    loadRequests();
    
    // Visual feedback
    refreshBtn.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        refreshBtn.style.transform = 'rotate(0deg)';
    }, 500);
});

// Initialize
checkAuth();