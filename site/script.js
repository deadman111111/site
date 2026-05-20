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
  },
  "egipet": {
    title: "Египет",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "japan": {
    title: "Япония",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "india": {
    title: "Индия",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "indonezia": {
    title: "Индонезия",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "australia": {
    title: "Австралия",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "uar": {
    title: "ЮАР",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "uae": {
    title: "ОАЭ",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "china": {
    title: "Китай",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "kenya": {
    title: "Кения",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  },
  "khazahstan": {
    title: "Казахстан",
    text: `
      <p>Безвизовый режим для россиян до 15 дней.</p>
      <p>При необходимости можно оформить электронную визу.</p>
    `
  }
};

function openCountryModal(countryKey) {
  if (countryData[countryKey]) {
    title.textContent = countryData[countryKey].title;
    content.innerHTML = countryData[countryKey].text;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
}

document.querySelectorAll(".map-point").forEach(point => {
  point.addEventListener("mouseenter", function (e) {
    const countryName = this.getAttribute("data-name");
    tooltip.textContent = countryName;
    tooltip.style.display = "block";

    tooltip.style.left = (e.clientX + 10) + "px";
    tooltip.style.top = (e.clientY + 10) + "px";
  });

  point.addEventListener("mousemove", function (e) {
    tooltip.style.left = (e.clientX + 10) + "px";
    tooltip.style.top = (e.clientY + 10) + "px";
  });

  point.addEventListener("mouseleave", function () {
    tooltip.style.display = "none";
  });

  point.addEventListener("click", function () {
    const countryKey = this.getAttribute("data-country");
    openCountryModal(countryKey);
  });
});

span.onclick = function () {
  modal.style.display = "none";
  document.body.style.overflow = "";
};

window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }
};