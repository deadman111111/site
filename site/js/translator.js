// Простой переводчик без внешних зависимостей
const translations = {
    ru: {
        lang: "Рус",
        title: "TripMap | Следуй за мечтой",
        support: "Поддержка",
        registration: "Регистрация",
        login: "Вход",
        infoTitle: "Краткая информация",
        infoText: "Нажмите на точку на карте, чтобы узнать информацию о визовых требованиях страны.<br><br>🟢 Зелёная — без визы<br> Жёлтая — лёгкая виза<br>🔴 Красная — сложная виза",
        modalTitle: "Страна",
        modalContent: "Здесь будет информация о стране: виза, въезд, требования и т.п.",
        tooltip: "Загрузка...",
        profile: "Профиль",
        favorites: "Избранное",
        logout: "Выйти",
        editData: "Изменить данные",
        changePassword: "Смена пароля",
        currentLanguage: "Текущий язык интерфейса: ",
        registrationTitle: "Регистрация",
        loginTitle: "Вход",
        registerBtn: "Зарегистрироваться",
        loginBtn: "Войти",
        limitTitle: "Требуется регистрация",
        limitText1: "Незарегистрированные пользователи могут просматривать только одну страну.",
        limitText2: "Пожалуйста, зарегистрируйтесь или войдите, чтобы получить полный доступ.",
        goToReg: "Зарегистрироваться",
        goToLogin: "Войти",
        editDataTitle: "Изменить данные",
        saveBtn: "Сохранить",
        changePasswordTitle: "Смена пароля",
        currentPassword: "Текущий пароль",
        newPassword: "Новый пароль",
        confirmPassword: "Подтвердите пароль"
    },
    en: {
        lang: "Eng",
        title: "TripMap | Follow Your Dream",
        support: "Support",
        registration: "Registration",
        login: "Login",
        infoTitle: "Quick Info",
        infoText: "Click on a point on the map to learn about the country's visa requirements.<br><br>🟢 Green — visa-free<br> Yellow — easy visa<br>🔴 Red — complex visa",
        modalTitle: "Country",
        modalContent: "Country information will appear here: visa, entry, requirements, etc.",
        tooltip: "Loading...",
        profile: "Profile",
        favorites: "Favorites",
        logout: "Logout",
        editData: "Edit Data",
        changePassword: "Change Password",
        currentLanguage: "Current interface language: ",
        registrationTitle: "Registration",
        loginTitle: "Login",
        registerBtn: "Register",
        loginBtn: "Login",
        limitTitle: "Registration Required",
        limitText1: "Unregistered users can only view one country.",
        limitText2: "Please register or login to get full access.",
        goToReg: "Register",
        goToLogin: "Login",
        editDataTitle: "Edit Data",
        saveBtn: "Save",
        changePasswordTitle: "Change Password",
        currentPassword: "Current Password",
        newPassword: "New Password",
        confirmPassword: "Confirm Password"
    }
};

class Translator {
    constructor() {
        console.log('🌍 Translator initializing...');
        this.currentLang = localStorage.getItem('lang') || 'ru';
        this.init();
    }

    init() {
        console.log('📌 Current language:', this.currentLang);
        this.translatePage();
        this.bindButton();
    }

    translatePage() {
        console.log('🔄 Translating page to', this.currentLang);
        const t = translations[this.currentLang];

        // Title
        document.title = t.title;

        // Кнопка языка
        const langBtn = document.querySelector('[data-lang-btn]');
        if (langBtn) {
            const img = langBtn.querySelector('img');
            langBtn.innerHTML = `${t.lang} `;
            if (img) langBtn.appendChild(img);
            console.log('✅ Language button updated');
        }

        // Кнопка "Поддержка"
        const supportBtn = Array.from(document.querySelectorAll('button'))
            .find(b => b.textContent.includes('Поддержка') || b.textContent.includes('Support'));
        if (supportBtn && t.support) {
            const img = supportBtn.querySelector('img');
            supportBtn.innerHTML = `${t.support} `;
            if (img) supportBtn.appendChild(img);
        }

        // Ссылка "Регистрация"
        const regLink = document.querySelector('.d3 a');
        if (regLink && t.registration) {
            regLink.textContent = t.registration;
        }

        // Кнопка "Вход" в шапке
        const loginBtnHeader = document.querySelector('#loginBtn');
        if (loginBtnHeader && t.login) {
            loginBtnHeader.textContent = t.login;
        }

        // Всплывающая информация
        const infoTitle = document.querySelector('.info-popup__title');
        const infoText = document.querySelector('.info-popup__text');
        if (infoTitle && t.infoTitle) infoTitle.textContent = t.infoTitle;
        if (infoText && t.infoText) infoText.innerHTML = t.infoText;

        // Модальное окно страны
        const modalTitle = document.getElementById('modalTitle');
        const modalContent = document.getElementById('modalContent');
        if (modalTitle && t.modalTitle) modalTitle.textContent = t.modalTitle;
        if (modalContent && t.modalContent) modalContent.innerHTML = t.modalContent;

        // Тултип
        const tooltip = document.getElementById('mapTooltip');
        if (tooltip && t.tooltip) tooltip.textContent = t.tooltip;

        // Перевод модальных окон
        this.translateAuthModals(t);
        this.translateLimitModal(t);
        this.translateProfileModal(t);
        this.translateEditDataModal(t);
        this.translateChangePasswordModal(t);

        localStorage.setItem('lang', this.currentLang);
        console.log('✅ Translation complete');

        // === FIX: Sync Profile Dropdown ===
        // Обновляем значение выпадающего списка в профиле, если он существует
        const profileSelect = document.getElementById('languageSelect');
        if (profileSelect) {
            profileSelect.value = this.currentLang;
        }
        // ================================

        // Отправляем событие о смене языка для скриптов карты
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: this.currentLang } }));
    }

    translateAuthModals(t) {
        // Регистрация
        const regTitle = document.querySelector('#regModal h2');
        if (regTitle) regTitle.textContent = t.registrationTitle;
        const regSubmit = document.querySelector('#regForm button[type="submit"]');
        if (regSubmit) regSubmit.textContent = t.registerBtn;

        // Вход
        const loginTitle = document.querySelector('#loginModal h2');
        if (loginTitle) loginTitle.textContent = t.loginTitle;

        const loginSubmit = document.querySelector('#loginForm button[type="submit"]');
        if (loginSubmit) loginSubmit.textContent = t.loginBtn;
    }

    translateLimitModal(t) {
        const limitTitle = document.querySelector('#limitModal h2');
        if (limitTitle) limitTitle.textContent = t.limitTitle;
        const limitTexts = document.querySelectorAll('#limitModal .limit-modal-text p');
        if (limitTexts.length >= 2) {
            limitTexts[0].textContent = t.limitText1;
            limitTexts[1].textContent = t.limitText2;
        }

        const goToRegBtn = document.getElementById('goToReg');
        const goToLoginBtn = document.getElementById('goToLogin');
        if (goToRegBtn) goToRegBtn.textContent = t.goToReg;
        if (goToLoginBtn) goToLoginBtn.textContent = t.goToLogin;
    }

    translateProfileModal(t) {
        const profileTitle = document.querySelector('#profileModal h2');
        if (profileTitle) profileTitle.textContent = t.profile;
        const editDataSpan = document.querySelector('#editDataBtn span');
        const changePasswordSpan = document.querySelector('#changePasswordBtn span');

        if (editDataSpan) editDataSpan.textContent = t.editData;
        if (changePasswordSpan) changePasswordSpan.textContent = t.changePassword;

        const langLabel = document.querySelector('#profileModal .profile-info-item span');
        if (langLabel) langLabel.textContent = t.currentLanguage;
    }

    translateEditDataModal(t) {
        const editTitle = document.querySelector('#editDataModal h2');
        const editSubmit = document.querySelector('#editDataForm button[type="submit"]');
        if (editTitle) editTitle.textContent = t.editDataTitle;
        if (editSubmit) editSubmit.textContent = t.saveBtn;
    }

    translateChangePasswordModal(t) {
        const changeTitle = document.querySelector('#changePasswordModal h2');
        const changeSubmit = document.querySelector('#changePasswordForm button[type="submit"]');
        if (changeTitle) changeTitle.textContent = t.changePasswordTitle;
        if (changeSubmit) changeSubmit.textContent = t.saveBtn;
        
        const currentPwdInput = document.querySelector('#currentPassword');
        const newPwdInput = document.querySelector('#newPassword');
        const confirmPwdInput = document.querySelector('#confirmPassword');

        if (currentPwdInput) currentPwdInput.placeholder = t.currentPassword;
        if (newPwdInput) newPwdInput.placeholder = t.newPassword;
        if (confirmPwdInput) confirmPwdInput.placeholder = t.confirmPassword;
    }

    bindButton() {
        const langBtn = document.querySelector('[data-lang-btn]');
        if (langBtn) {
            // Удаляем старые обработчики клонированием
            const newLangBtn = langBtn.cloneNode(true);
            langBtn.parentNode.replaceChild(newLangBtn, langBtn);
            
            newLangBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🔄 Language button clicked!');
                this.currentLang = this.currentLang === 'ru' ? 'en' : 'ru';
                this.translatePage();
                console.log('🌐 Language switched to', this.currentLang);
            });
            console.log('✅ Button listener attached');
        } else {
            console.error('❌ Cannot bind button - not found!');
            setTimeout(() => this.bindButton(), 1000);
        }
    }
}

// Запуск после полной загрузки DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log(' DOM loaded, initializing translator...');
        window.translator = new Translator();
    });
} else {
    console.log('📄 DOM already loaded, initializing translator...');
    window.translator = new Translator();
}