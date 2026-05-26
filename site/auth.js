let currentUser = null;
let guestViewCount = 0;
let guestViewedCountry = null;

// Проверка авторизации при загрузке
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    setupAuthButtons();
    setupModals();
});

function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        showUserInfo();
        guestViewCount = 0;
        guestViewedCountry = null;
    }
}

function showUserInfo() {
    const authButtons = document.getElementById('authButtons');
    const userInfo = document.getElementById('userInfo');
    if (authButtons && userInfo) {
        authButtons.style.display = 'none';
        userInfo.style.display = 'flex';
        document.getElementById('userName').textContent = currentUser.name;
        
        // Обновляем профиль если есть функция
        if (typeof updateUserInfo === 'function') {
            updateUserInfo();
        }
    }
}

function setupAuthButtons() {
    const regBtn = document.getElementById('regBtn');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const regForm = document.getElementById('regForm');
    const loginForm = document.getElementById('loginForm');
    
    if (regBtn) {
        regBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openAuthModal('regModal');
        });
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openAuthModal('loginModal');
        });
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    if (regForm) {
        regForm.addEventListener('submit', register);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', login);
    }
}

function setupModals() {
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            closeAuthModal(this.closest('.modal-window').id);
        });
    });
    
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-window')) {
            closeAuthModal(e.target.id);
        }
    });
    
    const goToReg = document.getElementById('goToReg');
    const goToLogin = document.getElementById('goToLogin');
    
    if (goToReg) {
        goToReg.addEventListener('click', function() {
            closeAuthModal('limitModal');
            openAuthModal('regModal');
        });
    }
    
    if (goToLogin) {
        goToLogin.addEventListener('click', function() {
            closeAuthModal('limitModal');
            openAuthModal('loginModal');
        });
    }
}

function openAuthModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeAuthModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        const messageDiv = document.getElementById(modalId.replace('Modal', 'Message'));
        if (messageDiv) messageDiv.textContent = '';
    }
}

function canViewCountry(countryKey) {
    if (currentUser) {
        return true;
    }
    
    if (guestViewedCountry === null) {
        guestViewedCountry = countryKey;
        guestViewCount = 1;
        return true;
    } else if (guestViewedCountry === countryKey) {
        return true;
    } else {
        openAuthModal('limitModal');
        return false;
    }
}

function resetGuestAccess() {
    guestViewCount = 0;
    guestViewedCountry = null;
}

async function register(e) {
    e.preventDefault();
    
    const login = document.getElementById('regLogin').value.trim();
    const password = document.getElementById('regPassword').value;
    const passwordRepeat = document.getElementById('regPasswordRepeat').value;
    const messageDiv = document.getElementById('regMessage');
    
    if (password !== passwordRepeat) {
        messageDiv.textContent = 'Пароли не совпадают!';
        messageDiv.className = 'error';
        return;
    }
    
    if (password.length < 6) {
        messageDiv.textContent = 'Пароль должен быть не менее 6 символов!';
        messageDiv.className = 'error';
        return;
    }
    
    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: login, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            messageDiv.textContent = 'Регистрация успешна! Вход...';
            messageDiv.className = 'success';
            setTimeout(() => {
                closeAuthModal('regModal');
                loginUser(login, password);
            }, 1500);
        } else {
            messageDiv.textContent = data.error;
            messageDiv.className = 'error';
        }
    } catch (error) {
        messageDiv.textContent = 'Ошибка соединения';
        messageDiv.className = 'error';
    }
}

async function login(e) {
    e.preventDefault();
    await loginUser(
        document.getElementById('loginName').value.trim(),
        document.getElementById('loginPassword').value
    );
}

async function loginUser(name, password) {
    const messageDiv = document.getElementById('loginMessage');
    
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            currentUser = data.user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showUserInfo();
            closeAuthModal('loginModal');
            resetGuestAccess();
            location.reload();
        } else {
            messageDiv.textContent = data.error;
            messageDiv.className = 'error';
        }
    } catch (error) {
        messageDiv.textContent = 'Ошибка соединения';
        messageDiv.className = 'error';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    resetGuestAccess();
    
    const authButtons = document.getElementById('authButtons');
    const userInfo = document.getElementById('userInfo');
    
    if (authButtons && userInfo) {
        authButtons.style.display = 'flex';
        userInfo.style.display = 'none';
    }
    
    location.reload();
}

// Экспорт функций для других файлов
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.getCurrentUser = function() { return currentUser; };


window.addEventListener('DOMContentLoaded', function() {
  const lang = localStorage.getItem('lang') || 'ru';
  const t = lang === 'en' ? {
    profile: "Profile",
    favorites: "Favorites",
    logout: "Logout"
  } : {
    profile: "Профиль",
    favorites: "Избранное",
    logout: "Выйти"
  };
  
  const profileMenuItem = document.querySelector('#profileBtn span');
  const favoritesMenuItem = document.querySelector('#favoritesBtn span');
  const logoutMenuItem = document.querySelector('#dropdownLogout span');
  
  if (profileMenuItem) profileMenuItem.textContent = t.profile;
  if (favoritesMenuItem) favoritesMenuItem.textContent = t.favorites;
  if (logoutMenuItem) logoutMenuItem.textContent = t.logout;
});