ymaps.ready(init);

const modal = document.getElementById("countryModal");
const span = document.querySelector(".close");
const title = document.getElementById("modalTitle");
const content = document.getElementById("modalContent");
const tooltip = document.getElementById("mapTooltip");

const infoBtn = document.getElementById("infoBtn");
const infoPopup = document.getElementById("infoPopup");

// Данные по странам
const countryData = {
    turkey: { 
        coords: [39.0, 35.0], 
        title: "Турция", 
        visaType: 'easy', 
        text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок пребывания:</strong> до 60 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, действительный минимум 4 месяца</p><p>💡 <strong>Совет:</strong> распечатайте обратный билет и бронь отеля — могут спросить на границе</p>" 
    },
    vietnam: { 
        coords: [14.0, 108.0], 
        title: "Вьетнам", 
        visaType: 'easy', 
        text: "<p>🛂 <strong>Виза:</strong> не нужна до 15 дней</p><p>📅 <strong>Продление:</strong> возможно через виза-ран</p><p>📋 <strong>Требования:</strong> загранпаспорт, обратный билет</p><p>💡 <strong>Совет:</strong> для длительного пребывания оформите e-visa на 90 дней</p>" 
    },
    egipet: { 
        coords: [26.8, 30.8], 
        title: "Египет", 
        visaType: 'medium', 
        text: "<p>🛂 <strong>Виза:</strong> по прилёту ($25)</p><p>📅 <strong>Срок:</strong> до 30 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет, $2000 или бронь отеля</p><p>💡 <strong>Совет:</strong> визу можно получить бесплатно в аэропортах Шарм-эль-Шейха при полёте на Синай</p>" 
    },
    japan: { 
        coords: [36.2, 138.2], 
        title: "Япония", 
        visaType: 'hard', 
        text: "<p>🛂 <strong>Виза:</strong> требуется, оформляется в консульстве</p><p>📋 <strong>Документы:</strong> приглашение, программа пребывания, финансовые гарантии, справка с работы</p><p>⏱️ <strong>Срок рассмотрения:</strong> 4-7 рабочих дней</p><p>💡 <strong>Совет:</strong> начинайте оформление за 1-2 месяца до поездки</p>" 
    },
    india: { 
        coords: [20.5, 78.9], 
        title: "Индия", 
        visaType: 'medium', 
        text: "<p>🛂 <strong>Виза:</strong> электронная (e-Visa)</p><p>📅 <strong>Срок:</strong> до 60 дней с момента въезда</p><p>📋 <strong>Требования:</strong> загранпаспорт, фото, обратный билет</p><p>💡 <strong>Совет:</strong> оформляйте e-Visa минимум за 4 дня до вылета на официальном портале</p>" 
    },
    indonezia: { 
        coords: [-0.7, 113.9], 
        title: "Индонезия", 
        visaType: 'easy', 
        text: "<p>🛂 <strong>Виза:</strong> не нужна до 30 дней</p><p>📅 <strong>Продление:</strong> возможно ещё на 30 дней на месте</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет</p><p>💡 <strong>Совет:</strong> имейте при себе подтверждение проживания и достаточные средства</p>" 
    },
    australia: { 
        coords: [-25.2, 133.7], 
        title: "Австралия", 
        visaType: 'hard', 
        text: "<p>🛂 <strong>Виза:</strong> электронная (subclass 600), требуется</p><p>📋 <strong>Документы:</strong> финансовые гарантии, цель поездки, медицинские страховки</p><p>⏱️ <strong>Срок:</strong> рассмотрение до 1 месяца</p><p>💡 <strong>Совет:</strong> подавайтесь онлайн, указывайте подробный маршрут и подтверждение связей с родиной</p>" 
    },
    uar: { 
        coords: [-30.5, 22.9], 
        title: "ЮАР", 
        visaType: 'easy', 
        text: "<p>🛂 <strong>Виза:</strong> не нужна до 90 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт с 2 пустыми страницами, обратный билет, подтверждение финансов</p><p>💡 <strong>Совет:</strong> имейте при себе сертификат о вакцинации от жёлтой лихорадки при въезде из эндемичных стран</p>" 
    },
    uae: { 
        coords: [23.4, 53.8], 
        title: "ОАЭ", 
        visaType: 'easy', 
        text: "<p>🛂 <strong>Виза:</strong> не нужна до 90 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев)</p><p>💡 <strong>Совет:</strong> распечатайте бронь отеля и обратный билет — могут спросить на паспортном контроле</p><p>🌡️ <strong>Климат:</strong> учитывайте жару летом, лучшее время — октябрь-апрель</p>" 
    },
    china: { 
        coords: [35.8, 104.1], 
        title: "Китай", 
        visaType: 'hard', 
        text: "<p>🛂 <strong>Виза:</strong> требуется, оформляется в визовом центре</p><p>📋 <strong>Документы:</strong> приглашение или ваучер, бронь отелей и билетов, финансовые гарантии</p><p>⏱️ <strong>Срок:</strong> 5-7 рабочих дней (есть срочное оформление)</p><p>💡 <strong>Совет:</strong> для транзита до 72/144 часов виза не нужна в некоторых городах</p>" 
    },
    kenya: { 
        coords: [-0.02, 37.9], 
        title: "Кения", 
        visaType: 'medium', 
        text: "<p>🛂 <strong>Виза:</strong> электронное разрешение eTA (с 2024 года)</p><p>💰 <strong>Стоимость:</strong> $30-35</p><p>📋 <strong>Требования:</strong> загранпаспорт, фото, обратный билет, прививка от жёлтой лихорадки</p><p>💡 <strong>Совет:</strong> оформляйте eTA на официальном портале за 3-7 дней до вылета</p>" 
    },
    khazahstan: { 
        coords: [48.0, 66.9], 
        title: "Казахстан", 
        visaType: 'easy', 
        text: "<p>🛂 <strong>Виза:</strong> не нужна, въезд по внутреннему паспорту РФ</p><p>📅 <strong>Срок:</strong> до 90 дней</p><p>📋 <strong>Требования:</strong> регистрация при пребывании свыше 30 дней</p><p>💡 <strong>Совет:</strong> сохраните миграционную карту — она понадобится при выезде</p>" 
    }
};

let myMap;

function init() {
    myMap = new ymaps.Map("map", {
        center: [20, 40], 
        zoom: 2
    }, {
        minZoom: 2,
        maxZoom: 9,
        suppressMapOpenBlock: true
    });

    const southWest = [-80, -180];
    const northEast = [80, 180];
    myMap.setBounds([southWest, northEast], { 
        checkZoomRange: true, 
        exact: true 
    });
    myMap.behaviors.disable('infinityDragX');

    Object.entries(countryData).forEach(([key, c]) => {
        
        let pointClass = 'custom-map-point';
        if (c.visaType === 'medium') {
            pointClass += ' type-medium';
        } else if (c.visaType === 'hard') {
            pointClass += ' type-hard';
        }

        const PointLayout = ymaps.templateLayoutFactory.createClass(
            `<div class="${pointClass}"></div>`
        );

        const pl = new ymaps.Placemark(c.coords, {}, {
            iconLayout: PointLayout,
            iconShape: {
                type: 'Circle',
                coordinates: [0, 0],
                radius: 12
            },
            hideIconOnBalloonOpen: false
        });

        pl.events.add('click', function () {
            openCountryModal(key);
        });

        pl.events.add('mouseenter', function () {
            tooltip.textContent = c.title;
            tooltip.style.display = 'block';
        });

        pl.events.add('mouseleave', function () {
            tooltip.style.display = 'none';
        });

        myMap.geoObjects.add(pl);
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            closeInfoPopup();
        }
    });
}

// Тултип карты
document.addEventListener('mousemove', function(e) {
    if (tooltip.style.display === 'block') {
        const tooltipWidth = tooltip.offsetWidth || 150;
        const tooltipHeight = tooltip.offsetHeight || 40;
        
        let left = e.clientX + 15;
        let top = e.clientY + 10;
        
        if (left + tooltipWidth > window.innerWidth) {
            left = e.clientX - tooltipWidth - 15;
        }
        if (top + tooltipHeight > window.innerHeight) {
            top = window.innerHeight - tooltipHeight - 10;
        }
        
        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
    }
});

// Модальное окно
function openCountryModal(countryKey) {
    if (countryData[countryKey]) {
        const country = countryData[countryKey];
        
        title.textContent = '';
        title.style.animation = 'none';
        title.offsetHeight;
        title.textContent = country.title;
        title.style.animation = 'shine-rtl 2.5s linear infinite';
        
        content.style.opacity = '0';
        content.innerHTML = country.text;
        
        setTimeout(() => {
            content.style.transition = 'opacity 0.3s ease';
            content.style.opacity = '1';
        }, 100);
        
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
        
        closeInfoPopup();
    }
}

span.onclick = function () {
    closeModal();
};

window.onclick = function (event) {
    if (event.target === modal) {
        closeModal();
    }
};

function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
    title.style.animation = 'none';
    content.style.opacity = '1';
}

function closeInfoPopup() {
    infoPopup.classList.remove("show");
    infoPopup.setAttribute("aria-hidden", "true");
}

infoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    infoPopup.classList.toggle("show");
    infoPopup.setAttribute(
        "aria-hidden",
        infoPopup.classList.contains("show") ? "false" : "true"
    );
});

document.addEventListener("click", (e) => {
    if (!infoPopup.contains(e.target) && !infoBtn.contains(e.target)) {
        closeInfoPopup();
    }
});

window.addEventListener('resize', function() {
    if (myMap) {
        myMap.container.fitToViewport();
    }
});