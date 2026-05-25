// Простой переводчик без внешних зависимостей
const translations = {
  ru: {
    lang: "Рус",
    title: "TripMap | Следуй за мечтой",
    support: "Поддержка",
    registration: "Регистрация",
    login: "Вход",
    infoTitle: "Краткая информация",
    infoText: "Нажмите на точку на карте, чтобы узнать информацию о визовых требованиях страны.<br><br>🟢 Зелёная — без визы<br>🟡 Жёлтая — лёгкая виза<br>🔴 Красная — сложная виза",
    modalTitle: "Страна",
    modalContent: "Здесь будет информация о стране: виза, въезд, требования и т.п.",
    tooltip: "Загрузка..."
  },
  en: {
    lang: "Eng",
    title: "TripMap | Follow Your Dream",
    support: "Support",
    registration: "Registration",
    login: "Login",
    infoTitle: "Quick Info",
    infoText: "Click on a point on the map to learn about the country's visa requirements.<br><br>🟢 Green — visa-free<br>🟡 Yellow — easy visa<br>🔴 Red — complex visa",
    modalTitle: "Country",
    modalContent: "Country information will appear here: visa, entry, requirements, etc.",
    tooltip: "Loading..."
  }
};

class Translator {
  constructor() {
    console.log('🌍 Translator initializing...');
    this.currentLang = localStorage.getItem('lang') || 'ru';
    this.init();
  }

  init() {
    console.log(' Current language:', this.currentLang);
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
    } else {
      console.error('❌ Language button NOT found!');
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

    // Кнопка "Вход"
    const loginBtn = document.querySelector('.d3 button');
    if (loginBtn && t.login) {
      loginBtn.textContent = t.login;
    }

    // Всплывающая информация
    const infoTitle = document.querySelector('.info-popup__title');
    const infoText = document.querySelector('.info-popup__text');
    if (infoTitle && t.infoTitle) {
      infoTitle.textContent = t.infoTitle;
    }
    if (infoText && t.infoText) {
      infoText.innerHTML = t.infoText;
    }

    // Модальное окно
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    if (modalTitle && t.modalTitle) {
      modalTitle.textContent = t.modalTitle;
    }
    if (modalContent && t.modalContent) {
      modalContent.textContent = t.modalContent;
    }

    // Тултип
    const tooltip = document.getElementById('mapTooltip');
    if (tooltip && t.tooltip) {
      tooltip.textContent = t.tooltip;
    }

    localStorage.setItem('lang', this.currentLang);
    console.log('✅ Translation complete');
    this.translateCountries();
  }

  bindButton() {
    const langBtn = document.querySelector('[data-lang-btn]');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        console.log('🔄 Button clicked!');
        this.currentLang = this.currentLang === 'ru' ? 'en' : 'ru';
        this.translatePage();
        console.log('🌐 Language switched to', this.currentLang);
      });
      console.log('✅ Button listener attached');
    } else {
      console.error('❌ Cannot bind button - not found!');
    }
  }


translateCountries() {
    // Обновляем тултипы
    const tooltip = document.getElementById('mapTooltip');
    if (tooltip && tooltip.dataset.countryKey) {
        const key = tooltip.dataset.countryKey;
        if (currentLang === 'en' && countryNamesEn[key]) {
            tooltip.textContent = countryNamesEn[key];
        } else if (countryData[key]) {
            tooltip.textContent = countryData[key].title;
        }
    }
    
    // Обновляем открытое модальное окно
    const modalEl = document.getElementById('countryModal');
    if (modalEl && modalEl.style.display === 'block' && modalEl.dataset.countryKey) {
        const key = modalEl.dataset.countryKey;
        const titleEl = document.getElementById('modalTitle');
        if (titleEl && countryNamesEn[key]) {
            titleEl.textContent = currentLang === 'en' ? countryNamesEn[key] : countryData[key].title;
        }
    }
    
    // Синхронизируем глобальную переменную
    window.currentLang = this.currentLang;
    if (typeof currentLang !== 'undefined') {
        currentLang = this.currentLang;
    }
}
}

// Запуск
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM loaded, initializing translator...');
    window.translator = new Translator();
  });
} else {
  console.log('📄 DOM already loaded, initializing translator...');
  window.translator = new Translator();
}