const modal    = document.getElementById("countryModal");
const span     = document.querySelector(".close");
const title    = document.getElementById("modalTitle");
const content  = document.getElementById("modalContent");
const tooltip  = document.getElementById("mapTooltip");

// Данные по странам
const countryData = {
  "turkey": {
    title: "Турция",
    text: `
      <p>Виза: электронная виза.</p>
      <p>Срок действия биометрического паспорта: не менее 6 месяцев.</p>
      <p>Срок пребывания: до 90 дней.</p>
    `
  },
  "vietnam": {
    title: "Вьетнам",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  }
};

// Функция открытия модального окна для страны
function openCountryModal(countryKey) {
  if (countryData[countryKey]) {
    title.textContent = countryData[countryKey].title;
    content.innerHTML = countryData[countryKey].text;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
}

// Обработка всех точек на карте
document.querySelectorAll(".map-point").forEach(point => {
  // Показ тултипа при наведении
  point.addEventListener("mouseenter", function (e) {
    const countryName = this.getAttribute("data-name");
    tooltip.textContent = countryName;
    tooltip.style.display = "block";

    // Позиционируем над курсором
    tooltip.style.left = (e.clientX + 10) + "px";
    tooltip.style.top = (e.clientY + 10) + "px";
  });

  // Следование тултипа за мышью
  point.addEventListener("mousemove", function (e) {
    tooltip.style.left = (e.clientX + 10) + "px";
    tooltip.style.top = (e.clientY + 10) + "px";
  });

  // Скрытие тултипа при уходе мыши
  point.addEventListener("mouseleave", function () {
    tooltip.style.display = "none";
  });

  // Клик по точке — открытие модалки
  point.addEventListener("click", function () {
    const countryKey = this.getAttribute("data-country");
    openCountryModal(countryKey);
  });
});

// Закрыть модалку по крестику
span.onclick = function () {
  modal.style.display = "none";
  document.body.style.overflow = "";
};

// Закрыть модалку по клику вне окна
window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }
};