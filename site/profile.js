let currentUserData = null;

document.addEventListener('DOMContentLoaded', function() {
    setupUserMenu();
    setupProfileModal();
    setupEditDataModal();
    setupChangePasswordModal();
    setupLanguageSelector();
});

function updateUserInfo() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
        currentUserData = user;
        const userNameSpan = document.getElementById('userName');
        const profileUsernameSpan = document.getElementById('profileUsername');
        const dropdownUserName = document.getElementById('dropdownUserName'); // Добавлено
        
        if (userNameSpan) userNameSpan.textContent = user.name;
        if (profileUsernameSpan) profileUsernameSpan.textContent = user.name;
        if (dropdownUserName) dropdownUserName.textContent = user.name; // Добавлено

        const avatar = localStorage.getItem(`avatar_${user.id}`);
        const userAvatarSmall = document.getElementById('userAvatarSmall');
        const profileAvatar = document.getElementById('profileAvatar');
        const dropdownAvatar = document.getElementById('dropdownAvatar'); // Добавлено
        
        if (avatar) {
            if (userAvatarSmall) userAvatarSmall.src = avatar;
            if (profileAvatar) profileAvatar.src = avatar;
            if (dropdownAvatar) dropdownAvatar.src = avatar; // Добавлено
        }
    }
}

function setupUserMenu() {
    const userNameWrapper = document.getElementById('userNameWrapper');
    const userDropdown = document.getElementById('userDropdown');
    
    if (userNameWrapper) {
        userNameWrapper.addEventListener('click', function(e) {
            e.stopPropagation();
            if (userDropdown) userDropdown.classList.toggle('show');
        });
    }

    document.addEventListener('click', function(e) {
        if (userDropdown && userNameWrapper && !userNameWrapper.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
    });

    const profileBtn = document.getElementById('profileBtn');
    const favoritesBtn = document.getElementById('favoritesBtn');
    const dropdownLogout = document.getElementById('dropdownLogout');

    if (profileBtn) {
        profileBtn.addEventListener('click', function() {
            if (userDropdown) userDropdown.classList.remove('show');
            if (typeof openAuthModal === 'function') {
                openAuthModal('profileModal');
            }
            updateUserInfo();
        });
    }

    if (favoritesBtn) {
        favoritesBtn.addEventListener('click', function() {
            if (userDropdown) userDropdown.classList.remove('show');
            if (typeof openFavoritesModal === 'function') {
                openFavoritesModal();
            }
        });
    }

    if (dropdownLogout) {
        dropdownLogout.addEventListener('click', function() {
            if (userDropdown) userDropdown.classList.remove('show');
            if (typeof logout === 'function') logout();
        });
    }
}

function setupProfileModal() {
    const changeAvatarOverlay = document.getElementById('changeAvatarOverlay');
    const avatarInput = document.getElementById('avatarInput');
    
    if (changeAvatarOverlay) {
        changeAvatarOverlay.addEventListener('click', function() {
            if (avatarInput) avatarInput.click();
        });
    }

    if (avatarInput) {
        avatarInput.addEventListener('change', function(e) {
            handleAvatarUpload(e);
        });
    }

    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            changeInterfaceLanguage(this.value);
        });
    }
}

function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (file && currentUserData) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const avatarData = event.target.result;
            localStorage.setItem(`avatar_${currentUserData.id}`, avatarData);
            
            const userAvatarSmall = document.getElementById('userAvatarSmall');
            const profileAvatar = document.getElementById('profileAvatar');
            const dropdownAvatar = document.getElementById('dropdownAvatar'); // Добавлено
            
            if (userAvatarSmall) userAvatarSmall.src = avatarData;
            if (profileAvatar) profileAvatar.src = avatarData;
            if (dropdownAvatar) dropdownAvatar.src = avatarData; // Добавлено
            
            fetch('/api/user/avatar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: currentUserData.id, avatar: avatarData })
            }).catch(err => console.error('Error uploading avatar:', err));
        };
        reader.readAsDataURL(file);
    }
}

function changeInterfaceLanguage(lang) {
  console.log('Changing language to:', lang);
  
  if (currentUserData) {
    localStorage.setItem(`lang_${currentUserData.id}`, lang);
  }
  localStorage.setItem('lang', lang);
  window.currentLang = lang;
  
  // Если есть глобальный переводчик, используем его
  if (window.translator) {
    window.translator.currentLang = lang;
    window.translator.translatePage();
  } else {
    // Иначе просто обновляем страницу
    location.reload();
  }
}

// Добавьте эту функцию для обновления выпадающего меню
function updateDropdownTranslations() {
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
}

// Слушаем событие смены языка
window.addEventListener('languageChanged', function(e) {
  console.log('Language changed event received:', e.detail.lang);
  updateDropdownTranslations();
  
  // Обновляем имя пользователя в выпадающем меню
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if (user) {
    const dropdownUserName = document.getElementById('dropdownUserName');
    if (dropdownUserName) dropdownUserName.textContent = user.name;
  }
});

function setupEditDataModal() {
    const editDataBtn = document.getElementById('editDataBtn');
    const editDataForm = document.getElementById('editDataForm');
    
    if (editDataBtn) {
        editDataBtn.addEventListener('click', function() {
            const user = JSON.parse(localStorage.getItem('currentUser'));
            const editLogin = document.getElementById('editLogin'); // Исправлена опечатка
            if (editLogin && user) editLogin.value = user.name;
            if (typeof openAuthModal === 'function') openAuthModal('editDataModal');
        });
    }

    if (editDataForm) {
        editDataForm.addEventListener('submit', async function(e) { // Исправлена опечатка
            e.preventDefault();
            
            const newLogin = document.getElementById('editLogin').value.trim();
            const messageDiv = document.getElementById('editDataMessage'); // Исправлена опечатка
            
            if (newLogin.length < 3) {
                if (messageDiv) {
                    messageDiv.textContent = 'Логин должен быть не менее 3 символов';
                    messageDiv.className = 'error';
                } 
                return;
            }
            
            try {
                const response = await fetch('/api/user/update-name', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: currentUserData.id, newName: newLogin })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    currentUserData.name = newLogin;
                    localStorage.setItem('currentUser', JSON.stringify(currentUserData)); // Исправлена опечатка
                    
                    if (messageDiv) {
                        messageDiv.textContent = 'Данные успешно обновлены';
                        messageDiv.className = 'success'; // Исправлена опечатка
                    }
                    
                    setTimeout(() => { // Исправлена опечатка
                        if (typeof closeAuthModal === 'function') closeAuthModal('editDataModal');
                        updateUserInfo();
                    }, 1500);
                } else {
                    if (messageDiv) {
                        messageDiv.textContent = data.error;
                        messageDiv.className = 'error';
                    }
                }
             } catch (error) {
                if (messageDiv) {
                    messageDiv.textContent = 'Ошибка соединения';
                    messageDiv.className = 'error';
                }
             }
        });
    }
}

function setupChangePasswordModal() {
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    const changePasswordForm = document.getElementById('changePasswordForm');
    
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', function() {
            if (typeof openAuthModal === 'function') openAuthModal('changePasswordModal');
        });
    }

    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const messageDiv = document.getElementById('changePasswordMessage');
            
            if (newPassword.length < 6) {
                if (messageDiv) {
                    messageDiv.textContent = 'Пароль должен быть не менее 6 символов';
                    messageDiv.className = 'error';
                }
                return;
            }
            
            if (newPassword !== confirmPassword) {
                if (messageDiv) {
                    messageDiv.textContent = 'Пароли не совпадают';
                    messageDiv.className = 'error';
                }
                return;
            }
            
            try {
                const response = await fetch('/api/user/change-password', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: currentUserData.id, currentPassword, newPassword })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    if (messageDiv) {
                        messageDiv.textContent = 'Пароль успешно изменен';
                        messageDiv.className = 'success';
                    }
                    
                    setTimeout(() => {
                        if (typeof closeAuthModal === 'function') closeAuthModal('changePasswordModal');
                        changePasswordForm.reset();
                    }, 1500);
                } else {
                    if (messageDiv) {
                        messageDiv.textContent = data.error;
                        messageDiv.className = 'error';
                    }
                }
            } catch (error) {
                if (messageDiv) {
                    messageDiv.textContent = 'Ошибка соединения';
                    messageDiv.className = 'error';
                }
            }
        });
    }
}

function setupLanguageSelector() {
    const lang = localStorage.getItem('lang') || 'ru';
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) languageSelect.value = lang;
}



// Добавьте эту функцию в конец profile.js
function syncProfileTranslations() {
  const lang = localStorage.getItem('lang') || 'ru';
  const t = lang === 'en' ? {
    profile: "Profile",
    favorites: "Favorites",
    logout: "Logout",
    editData: "Edit Data",
    changePassword: "Change Password",
    currentLanguage: "Current interface language: ",
    registration: "Registration",
    loginTitle: "Login",
    registerBtn: "Register",
    loginBtn: "Login",
    limitTitle: "Registration Required",
    limitText1: "Unregistered users can only view one country.",
    limitText2: "Please register or login to get full access.",
    goToReg: "Register",
    goToLogin: "Login"
  } : {
    profile: "Профиль",
    favorites: "Избранное",
    logout: "Выйти",
    editData: "Изменить данные",
    changePassword: "Смена пароля",
    currentLanguage: "Текущий язык интерфейса: ",
    registration: "Регистрация",
    loginTitle: "Вход",
    registerBtn: "Зарегистрироваться",
    loginBtn: "Войти",
    limitTitle: "Требуется регистрация",
    limitText1: "Незарегистрированные пользователи могут просматривать только одну страну.",
    limitText2: "Пожалуйста, зарегистрируйтесь или войдите, чтобы получить полный доступ.",
    goToReg: "Зарегистрироваться",
    goToLogin: "Войти"
  };
  
  // Выпадающее меню
  const profileMenuItem = document.querySelector('#profileBtn span');
  const favoritesMenuItem = document.querySelector('#favoritesBtn span');
  const logoutMenuItem = document.querySelector('#dropdownLogout span');
  
  if (profileMenuItem) profileMenuItem.textContent = t.profile;
  if (favoritesMenuItem) favoritesMenuItem.textContent = t.favorites;
  if (logoutMenuItem) logoutMenuItem.textContent = t.logout;
  
  // Модальное окно профиля
  const profileTitle = document.querySelector('#profileModal h2');
  if (profileTitle) profileTitle.textContent = t.profile;
  
  const editDataSpan = document.querySelector('#editDataBtn span');
  const changePasswordSpan = document.querySelector('#changePasswordBtn span');
  
  if (editDataSpan) editDataSpan.textContent = t.editData;
  if (changePasswordSpan) changePasswordSpan.textContent = t.changePassword;
  
  const langLabel = document.querySelector('#profileModal .profile-info-item span');
  if (langLabel) langLabel.textContent = t.currentLanguage;
}

// Слушаем событие смены языка
window.addEventListener('languageChanged', function(e) {
  console.log('Language changed to:', e.detail.lang);
  syncProfileTranslations();
});

// ===== ФУНКЦИИ ДЛЯ ИЗБРАННОГО =====

function openFavoritesModal() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        if (typeof openAuthModal === 'function') openAuthModal('limitModal');
        return;
    }
    
    const modal = document.getElementById('favoritesModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        loadFavorites(user.id);
    }
}

function closeFavoritesModal() {
    const modal = document.getElementById('favoritesModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function loadFavorites(userId) {
    const favoritesList = document.getElementById('favoritesList');
    if (!favoritesList) return;
    
    favoritesList.innerHTML = '<p style="text-align:center;padding:20px;color:#666;">Загрузка...</p>';
    
    fetch(`/api/favorites/${userId}`)
        .then(res => res.json())
        .then(data => {
            if (!data.favorites || data.favorites.length === 0) {
                favoritesList.innerHTML = '<p style="text-align:center;color:#666;padding:20px;">У вас пока нет избранных стран</p>';
                return;
            }
            
            const lang = localStorage.getItem('lang') || 'ru';
            const html = data.favorites.map(fav => {
                const name = lang === 'en' && window.countryNamesEn && window.countryNamesEn[fav.countryKey] 
                    ? window.countryNamesEn[fav.countryKey] 
                    : fav.countryName;
                
                const visaClass = fav.visaType === 'easy' ? 'easy' : fav.visaType === 'medium' ? 'medium' : 'hard';
                const visaText = lang === 'en' 
                    ? (fav.visaType === 'easy' ? 'Easy' : fav.visaType === 'medium' ? 'Medium' : 'Hard')
                    : (fav.visaType === 'easy' ? 'Лёгкая' : fav.visaType === 'medium' ? 'Средняя' : 'Сложная');
                
                return `
                    <div class="favorite-item" data-country="${fav.countryKey}">
                        <div class="favorite-info">
                            <h4>${name}</h4>
                            <span class="visa-badge ${visaClass}">${visaText}</span>
                        </div>
                        <div class="favorite-actions">
                            <button class="btn-view" onclick="viewFavoriteCountry('${fav.countryKey}')">Посмотреть</button>
                            <button class="btn-remove" onclick="removeFromFavorites('${userId}', '${fav.countryKey}')">Удалить</button>
                        </div>
                    </div>
                `;
            }).join('');
            
            favoritesList.innerHTML = html;
        })
        .catch(err => {
            console.error('Error loading favorites:', err);
            favoritesList.innerHTML = '<p style="text-align:center;color:#c62828;padding:20px;">Ошибка загрузки</p>';
        });
}

function viewFavoriteCountry(countryKey) {
    closeFavoritesModal();
    if (typeof openCountryModal === 'function') {
        openCountryModal(countryKey);
    }
}

function removeFromFavorites(userId, countryKey) {
    if (!confirm('Удалить эту страну из избранного?')) return;
    
    fetch('/api/favorites/remove', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, countryKey })
    })
    .then(res => res.json())
    .then(data => {
        loadFavorites(userId);
    })
    .catch(err => {
        console.error('Error:', err);
        alert('Ошибка при удалении');
    });
}

// Обработчик закрытия модального окна избранного
document.addEventListener('DOMContentLoaded', function() {
    const favoritesModal = document.getElementById('favoritesModal');
    const closeFavorites = favoritesModal?.querySelector('.close-modal');
    
    if (closeFavorites) {
        closeFavorites.addEventListener('click', function() {
            closeFavoritesModal();
        });
    }
    
    // Закрытие по клику вне окна
    window.addEventListener('click', function(e) {
        if (e.target === favoritesModal) {
            closeFavoritesModal();
        }
    });
});

// Экспорт функций
window.openFavoritesModal = openFavoritesModal;
window.closeFavoritesModal = closeFavoritesModal;
window.loadFavorites = loadFavorites;
window.viewFavoriteCountry = viewFavoriteCountry;
window.removeFromFavorites = removeFromFavorites;

// Обновляем функцию смены языка в profile.js
// Найдите и ЗАМЕНИТЕ функцию changeInterfaceLanguage в profile.js на эту:



