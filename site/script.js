let currentLang = localStorage.getItem('lang') || 'ru';

// Переводы названий стран
const countryNamesEn = {
    turkey: "Turkey", vietnam: "Vietnam", egipet: "Egypt", japan: "Japan",
    india: "India", indonezia: "Indonesia", australia: "Australia",
    uar: "South Africa", uae: "UAE", china: "China", kenya: "Kenya",
    khazahstan: "Kazakhstan", usa: "USA", mexico: "Mexico", brazil: "Brazil",
    peru: "Peru", cuba: "Cuba", chile: "Chile", israel: "Israel",
    singapore: "Singapore", canada: "Canada", argentina: "Argentina",
    venezuela: "Venezuela", belarus: "Belarus", uzbekistan: "Uzbekistan",
    tajikistan: "Tajikistan", turkmenistan: "Turkmenistan", kyrgyzstan: "Kyrgyzstan",
    thailand: "Thailand", poland: "Poland", uk: "United Kingdom", france: "France",
    germany: "Germany", czechia: "Czech Republic", italy: "Italy", sweden: "Sweden",
    finland: "Finland", norway: "Norway", north_korea: "North Korea",
    south_korea: "South Korea", iran: "Iran", malaysia: "Malaysia"
};

const countryTextsEn = {
    turkey: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 60 days</p><p>📋 <strong>Requirements:</strong> passport valid for at least 4 months</p><p>💡 <strong>Tip:</strong> print your return ticket and hotel booking — they may ask at the border</p>",
    vietnam: "<p>🛂 <strong>Visa:</strong> not required up to 15 days</p><p>📅 <strong>Extension:</strong> possible via visa run</p><p>📋 <strong>Requirements:</strong> passport, return ticket</p><p>💡 <strong>Tip:</strong> for long stay, apply for 90-day e-visa</p>",
    egipet: "<p>🛂 <strong>Visa:</strong> on arrival ($25)</p><p>📅 <strong>Duration:</strong> up to 30 days</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, $2000 or hotel booking</p><p>💡 <strong>Tip:</strong> visa is free at Sharm el-Sheikh airports when flying to Sinai</p>",
    japan: "<p>🛂 <strong>Visa:</strong> required, apply at consulate</p><p>📋 <strong>Documents:</strong> invitation, itinerary, financial guarantees, employment letter</p><p>⏱️ <strong>Processing:</strong> 4-7 business days</p><p>💡 <strong>Tip:</strong> start application 1-2 months before travel</p>",
    india: "<p>🛂 <strong>Visa:</strong> electronic (e-Visa)</p><p>📅 <strong>Duration:</strong> up to 60 days from entry</p><p>📋 <strong>Requirements:</strong> passport, photo, return ticket</p><p>💡 <strong>Tip:</strong> apply for e-Visa at least 4 days before departure on official portal</p>",
    indonezia: "<p>🛂 <strong>Visa:</strong> not required up to 30 days</p><p>📅 <strong>Extension:</strong> possible for another 30 days on-site</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket</p><p>💡 <strong>Tip:</strong> carry proof of accommodation and sufficient funds</p>",
    australia: "<p>🛂 <strong>Visa:</strong> electronic (subclass 600), required</p><p>📋 <strong>Documents:</strong> financial guarantees, purpose of visit, travel insurance</p><p>⏱️ <strong>Processing:</strong> up to 1 month</p><p>💡 <strong>Tip:</strong> apply online, provide detailed itinerary and proof of ties to home country</p>",
    uar: "<p>🛂 <strong>Visa:</strong> not required up to 90 days</p><p>📋 <strong>Requirements:</strong> passport with 2 blank pages, return ticket, proof of funds</p><p>💡 <strong>Tip:</strong> carry yellow fever vaccination certificate when entering from endemic countries</p>",
    uae: "<p>🛂 <strong>Visa:</strong> not required up to 90 days</p><p>📋 <strong>Requirements:</strong> passport (6+ months)</p><p>💡 <strong>Tip:</strong> print hotel booking and return ticket — may be asked at passport control</p><p>🌡️ <strong>Climate:</strong> consider summer heat, best time is October-April</p>",
    china: "<p>🛂 <strong>Visa:</strong> not required for tourists up to 15 days</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, hotel booking</p><p>💡 <strong>Tip:</strong> for stays over 15 days, work or study requires visa from consulate</p>",
    kenya: "<p>🛂 <strong>Visa:</strong> electronic authorization eTA (since 2024)</p><p>💰 <strong>Cost:</strong> $30-35</p><p>📋 <strong>Requirements:</strong> passport, photo, return ticket, yellow fever vaccination</p><p>💡 <strong>Tip:</strong> apply for eTA on official portal 3-7 days before departure</p>",
    khazahstan: "<p>🛂 <strong>Visa:</strong> not required, entry with internal Russian passport</p><p>📅 <strong>Duration:</strong> up to 90 days</p><p>📋 <strong>Requirements:</strong> registration if staying over 30 days</p><p>💡 <strong>Tip:</strong> keep migration card — needed when exiting</p>",
    usa: "<p>🛂 <strong>Visa:</strong> required (B1/B2), apply at consulate</p><p>📋 <strong>Documents:</strong> DS-160 form, photo, proof of funds, purpose of visit</p><p>⏱️ <strong>Processing:</strong> interview + 2-4 weeks review</p><p>💡 <strong>Tip:</strong> schedule interview early — queues can be long</p>",
    mexico: "<p>🛂 <strong>Visa:</strong> not required with valid US/Schengen/Canada/Japan/UK visa</p><p>📅 <strong>Duration:</strong> up to 180 days</p><p>📋 <strong>Requirements:</strong> passport, migration card (issued on plane)</p><p>💡 <strong>Tip:</strong> print return ticket and hotel booking — may be asked at border</p>",
    brazil: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 90 days within 180 days</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, proof of funds</p><p>💡 <strong>Tip:</strong> carry yellow fever vaccination certificate when entering from endemic regions</p>",
    peru: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 90 days within 180 days</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, $500 per person</p><p>💡 <strong>Tip:</strong> buy Machu Picchu tickets online 2-3 months in advance</p>",
    cuba: "<p>🛂 <strong>Visa:</strong> not required, tourist card required (issued at airport or by airline)</p><p>📅 <strong>Duration:</strong> up to 90 days</p><p>📋 <strong>Requirements:</strong> passport, travel insurance, return ticket</p><p>💡 <strong>Tip:</strong> tourist card can be bought at departure airport (~$20-25)</p>",
    chile: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 90 days</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, proof of funds</p><p>💡 <strong>Tip:</strong> you'll receive a PDI card on entry — don't lose it, needed for exit</p>",
    israel: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 90 days within 180 days</p><p>📋 <strong>Requirements:</strong> passport, return ticket, proof of accommodation and funds</p><p>💡 <strong>Tip:</strong> be prepared for thorough screening and questions about travel purpose at border</p>",
    singapore: "<p>🛂 <strong>Visa:</strong> not required up to 30 days</p><p>📅 <strong>Duration:</strong> up to 30 days with possible extension</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, proof of funds</p><p>💡 <strong>Tip:</strong> carry hotel booking and proof of sufficient funds</p>",
    canada: "<p>🛂 <strong>Visa:</strong> required (tourist or eTA with other visas)</p><p>📋 <strong>Documents:</strong> biometrics, proof of funds, purpose of visit, ties to home country</p><p>⏱️ <strong>Processing:</strong> 2-8 weeks review</p><p>💡 <strong>Tip:</strong> apply online, provide detailed itinerary and proof of return</p>",
    argentina: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 90 days within 180 days</p><p>📋 <strong>Requirements:</strong> passport, return ticket, proof of funds</p><p>💡 <strong>Tip:</strong> may be asked to show hotel booking and travel insurance on entry</p>",
    venezuela: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 90 days</p><p>📋 <strong>Requirements:</strong> passport, return ticket, proof of funds</p><p>💡 <strong>Tip:</strong> follow current Foreign Ministry recommendations due to unstable situation</p>",
    belarus: "<p>🛂 <strong>Visa:</strong> not required, entry with internal Russian passport</p><p>📅 <strong>Duration:</strong> unlimited</p><p>📋 <strong>Requirements:</strong> identity document</p><p>💡 <strong>Tip:</strong> flights from Russia are considered domestic, no passport control required</p>",
    uzbekistan: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 60 days</p><p>📋 <strong>Requirements:</strong> passport, OVIR registration if staying over 30 days</p><p>💡 <strong>Tip:</strong> keep migration card throughout stay — needed for exit</p>",
    tajikistan: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 30 days</p><p>📋 <strong>Requirements:</strong> passport, registration if staying over 30 days</p><p>💡 <strong>Tip:</strong> separate permit (GBAO) required for visiting Gorno-Badakhshan region</p>",
    turkmenistan: "<p>🛂 <strong>Visa:</strong> tourist or transit visa required</p><p>📅 <strong>Duration:</strong> tourist — up to 10 days (guided only), transit — 3-5 days</p><p>📋 <strong>Requirements:</strong> invitation from accredited tour operator or third-country visa for transit</p><p>💡 <strong>Tip:</strong> independent tourism is limited, check entry rules via consulate in advance</p>",
    kyrgyzstan: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 60 days</p><p>📋 <strong>Requirements:</strong> passport, registration if staying over 30 days</p><p>💡 <strong>Tip:</strong> migration card issued at border, don't lose it before exit</p>",
    thailand: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens</p><p>📅 <strong>Duration:</strong> up to 60 days (stamp on arrival)</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, proof of funds (~10,000 baht)</p><p>💡 <strong>Tip:</strong> have hotel booking and return ticket ready — often asked at passport control</p>",
    poland: "<p>🛂 <strong>Visa:</strong> Schengen (tourist visas practically suspended)</p><p>📋 <strong>Requirements:</strong> biometric passport, valid purpose (business/study/family)</p><p>⚠️ <strong>Restrictions:</strong> land border closed, entry only via third countries</p><p>💡 <strong>Tip:</strong> check current rules on consulate website, tourism heavily restricted</p>",
    uk: "<p>🛂 <strong>Visa:</strong> national UK visa required (not Schengen)</p><p>📋 <strong>Documents:</strong> 6-month financial history, purpose of visit, hotel bookings, return ticket</p><p>⏱️ <strong>Processing:</strong> 3-8 weeks review</p><p>💡 <strong>Tip:</strong> UK requires detailed financial report and clear itinerary, refusals common with incomplete package</p>",
    france: "<p>🛂 <strong>Visa:</strong> Schengen (issued, but mainly single-entry)</p><p>📋 <strong>Requirements:</strong> biometric passport, insurance, proof of funds and accommodation</p><p>⏱️ <strong>Processing:</strong> 5-15 days review</p><p>💡 <strong>Tip:</strong> France remains one of the most loyal to Russian tourists, apply in advance</p>",
    germany: "<p>🛂 <strong>Visa:</strong> Schengen (biometric passport strictly required since 01.01.2026)</p><p>📋 <strong>Documents:</strong> invitation or detailed itinerary, insurance, financial guarantees</p><p>⚠️ <strong>Restrictions:</strong> tourist visas rarely issued, priority for work/study</p><p>💡 <strong>Tip:</strong> old-style non-biometric passports not accepted</p>",
    czechia: "<p>🛂 <strong>Visa:</strong> Schengen (tourist visas suspended)</p><p>📋 <strong>Requirements:</strong> only visas for work, study, business or humanitarian purposes accepted</p><p>⚠️ <strong>Restrictions:</strong> biometric passport required, strict border control</p><p>💡 <strong>Tip:</strong> check allowed visa categories on Czech consulate website</p>",
    italy: "<p>🛂 <strong>Visa:</strong> Schengen (issued, but processing times increased)</p><p>📋 <strong>Requirements:</strong> biometric passport, hotel bookings, flight tickets, insurance</p><p>⏱️ <strong>Processing:</strong> up to 30 days review</p><p>💡 <strong>Tip:</strong> Italy remains popular destination, apply at least 1-2 months before travel</p>",
    sweden: "<p>🛂 <strong>Visa:</strong> Schengen (practically not issued for tourism)</p><p>📋 <strong>Requirements:</strong> valid reason required (business, study, sports, culture)</p><p>⚠️ <strong>Restrictions:</strong> high refusal rate for Russian tourists, strict financial document check</p><p>💡 <strong>Tip:</strong> prepare documents thoroughly, specify clear travel purpose</p>",
    finland: "<p>🛂 <strong>Visa:</strong> Schengen (tourist visas suspended)</p><p>⚠️ <strong>Restrictions:</strong> land border with Russia closed, entry only by air/sea</p><p>📋 <strong>Requirements:</strong> visas mainly for work, study and family</p><p>💡 <strong>Tip:</strong> check current border status on Finnish Ministry of Foreign Affairs website</p>",
    norway: "<p>🛂 <strong>Visa:</strong> Schengen (issued limitedly)</p><p>📋 <strong>Requirements:</strong> biometric passport, detailed itinerary, proof of funds</p><p>⚠️ <strong>Restrictions:</strong> high refusal rate for Russian tourists, priority for business/study</p><p>💡 <strong>Tip:</strong> Norway is in Schengen but not EU — rules may differ, check in advance</p>",
    north_korea: "<p>🛂 <strong>Visa:</strong> simplified entry for organized groups (visa-free by list)</p><p>📋 <strong>Requirements:</strong> apply via accredited tour operator, passport, group list</p><p>⚠️ <strong>Restrictions:</strong> mandatory guide accompaniment, no independent movement, filming restrictions</p><p>💡 <strong>Tip:</strong> check current entry rules with tour operator — conditions may change with international situation</p>",
    south_korea: "<p>🛂 <strong>Visa:</strong> required (tourist or electronic)</p><p>📋 <strong>Documents:</strong> passport, proof of funds, hotel bookings, return ticket</p><p>⏱️ <strong>Processing:</strong> 3-10 business days review</p><p>💡 <strong>Tip:</strong> monitor K-ETA system updates — entry conditions may change</p>",
    iran: "<p>🛂 <strong>Visa:</strong> on arrival or electronic (e-visa) up to 30 days</p><p>📋 <strong>Requirements:</strong> passport, return ticket, hotel booking, travel insurance</p><p>💡 <strong>Tip:</strong> women recommended to have headscarf (hijab), follow local dress and behavior norms</p>",
    malaysia: "<p>🛂 <strong>Visa:</strong> not required for Russian citizens up to 30 days</p><p>📋 <strong>Requirements:</strong> passport (6+ months), return ticket, proof of funds (~$500)</p><p>💡 <strong>Tip:</strong> may be asked to show hotel booking and sufficient funds on entry</p>"
};

ymaps.ready(init);

// Элементы DOM
const modal = document.getElementById("countryModal");
const title = document.getElementById("modalTitle");
const content = document.getElementById("modalContent");
const tooltip = document.getElementById("mapTooltip");
const infoBtn = document.getElementById("infoBtn");
const infoPopup = document.getElementById("infoPopup");

// Данные по странам
const countryData = {
    turkey: { coords: [39.0, 35.0], title: "Турция", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок пребывания:</strong> до 60 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, действительный минимум 4 месяца</p><p>💡 <strong>Совет:</strong> распечатайте обратный билет и бронь отеля — могут спросить на границе</p>" },
    vietnam: { coords: [14.0, 108.0], title: "Вьетнам", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна до 15 дней</p><p>📅 <strong>Продление:</strong> возможно через виза-ран</p><p>📋 <strong>Требования:</strong> загранпаспорт, обратный билет</p><p>💡 <strong>Совет:</strong> для длительного пребывания оформите e-visa на 90 дней</p>" },
    egipet: { coords: [26.8, 30.8], title: "Египет", visaType: 'medium', text: "<p>🛂 <strong>Виза:</strong> по прилёту ($25)</p><p>📅 <strong>Срок:</strong> до 30 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет, $2000 или бронь отеля</p><p>💡 <strong>Совет:</strong> визу можно получить бесплатно в аэропортах Шарм-эль-Шейха при полёте на Синай</p>" },
    japan: { coords: [36.2, 138.2], title: "Япония", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> требуется, оформляется в консульстве</p><p>📋 <strong>Документы:</strong> приглашение, программа пребывания, финансовые гарантии, справка с работы</p><p>⏱️ <strong>Срок рассмотрения:</strong> 4-7 рабочих дней</p><p>💡 <strong>Совет:</strong> начинайте оформление за 1-2 месяца до поездки</p>" },
    india: { coords: [20.5, 78.9], title: "Индия", visaType: 'medium', text: "<p>🛂 <strong>Виза:</strong> электронная (e-Visa)</p><p>📅 <strong>Срок:</strong> до 60 дней с момента въезда</p><p>📋 <strong>Требования:</strong> загранпаспорт, фото, обратный билет</p><p>💡 <strong>Совет:</strong> оформляйте e-Visa минимум за 4 дня до вылета на официальном портале</p>" },
    indonezia: { coords: [-0.7, 113.9], title: "Индонезия", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна до 30 дней</p><p>📅 <strong>Продление:</strong> возможно ещё на 30 дней на месте</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет</p><p>💡 <strong>Совет:</strong> имейте при себе подтверждение проживания и достаточные средства</p>" },
    australia: { coords: [-25.2, 133.7], title: "Австралия", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> электронная (subclass 600), требуется</p><p>📋 <strong>Документы:</strong> финансовые гарантии, цель поездки, медицинские страховки</p><p>⏱️ <strong>Срок:</strong> рассмотрение до 1 месяца</p><p>💡 <strong>Совет:</strong> подавайтесь онлайн, указывайте подробный маршрут и подтверждение связей с родиной</p>" },
    uar: { coords: [-30.5, 22.9], title: "ЮАР", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна до 90 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт с 2 пустыми страницами, обратный билет, подтверждение финансов</p><p>💡 <strong>Совет:</strong> имейте при себе сертификат о вакцинации от жёлтой лихорадки при въезде из эндемичных стран</p>" },
    uae: { coords: [23.4, 53.8], title: "ОАЭ", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна до 90 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев)</p><p>💡 <strong>Совет:</strong> распечатайте бронь отеля и обратный билет — могут спросить на паспортном контроле</p><p>🌡️ <strong>Климат:</strong> учитывайте жару летом, лучшее время — октябрь-апрель</p>" },
    china: { coords: [35.8, 104.1], title: "Китай", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для туристов до 15 дней</p><p> <strong>Требования:</strong> загранпаспорт (6+ мес.), обратный билет, бронь отеля</p><p>💡 <strong>Совет:</strong> для пребывания свыше 15 дней, работы или учёбы требуется оформление визы в консульстве</p>" },
    kenya: { coords: [-0.02, 37.9], title: "Кения", visaType: 'medium', text: "<p>🛂 <strong>Виза:</strong> электронное разрешение eTA (с 2024 года)</p><p>💰 <strong>Стоимость:</strong> $30-35</p><p>📋 <strong>Требования:</strong> загранпаспорт, фото, обратный билет, прививка от жёлтой лихорадки</p><p>💡 <strong>Совет:</strong> оформляйте eTA на официальном портале за 3-7 дней до вылета</p>" },
    khazahstan: { coords: [48.0, 66.9], title: "Казахстан", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна, въезд по внутреннему паспорту РФ</p><p>📅 <strong>Срок:</strong> до 90 дней</p><p>📋 <strong>Требования:</strong> регистрация при пребывании свыше 30 дней</p><p>💡 <strong>Совет:</strong> сохраните миграционную карту — она понадобится при выезде</p>" },
    usa: { coords: [39.8, -98.5], title: "США", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> требуется (B1/B2), оформление в консульстве</p><p>📋 <strong>Документы:</strong> анкета DS-160, фото, подтверждение финансов, цель поездки</p><p>⏱️ <strong>Срок:</strong> собеседование + рассмотрение 2-4 недели</p><p>💡 <strong>Совет:</strong> записывайтесь на собеседование заранее — очереди могут быть долгими</p>" },
    mexico: { coords: [23.6, -102.5], title: "Мексика", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна при наличии действующей визы США/Шенгена/Канады/Японии/Великобритании</p><p>📅 <strong>Срок:</strong> до 180 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, миграционная карта (выдаётся в самолёте)</p><p>💡 <strong>Совет:</strong> распечатайте обратный билет и бронь отеля — могут спросить на границе</p>" },
    brazil: { coords: [-14.2, -51.9], title: "Бразилия", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 90 дней в течение 180 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет, подтверждение финансов</p><p>💡 <strong>Совет:</strong> имейте при себе сертификат о вакцинации от жёлтой лихорадки при въезде из эндемичных регионов</p>" },
    peru: { coords: [-9.1, -75.0], title: "Перу", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 90 дней в течение 180 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет, $500 на человека</p><p>💡 <strong>Совет:</strong> для посещения Мачу-Пикчу покупайте билеты онлайн за 2-3 месяца</p>" },
    cuba: { coords: [21.5, -77.8], title: "Куба", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна, требуется туристическая карта (выдаётся в аэропорту или авиакомпанией)</p><p>📅 <strong>Срок:</strong> до 90 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, медицинская страховка, обратный билет</p><p>💡 <strong>Совет:</strong> туристическую карту можно купить в аэропорту вылета (~$20-25)</p>" },
    chile: { coords: [-35.6, -71.5], title: "Чили", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 90 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет, подтверждение финансов</p><p>💡 <strong>Совет:</strong> при въезде вам выдадут карточку PDI — не теряйте её, она нужна при выезде</p>" },
    israel: { coords: [32.1, 34.8], title: "Израиль", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 90 дней в течение 180 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, обратный билет, подтверждение проживания и финансов</p><p>💡 <strong>Совет:</strong> будьте готовы к тщательному досмотру и вопросам о цели поездки на границе</p>" },
    singapore: { coords: [1.3, 103.8], title: "Сингапур", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна до 30 дней</p><p>📅 <strong>Срок:</strong> до 30 дней с возможностью продления</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет, подтверждение финансов</p><p>💡 <strong>Совет:</strong> имейте при себе бронь отеля и подтверждение достаточных средств</p>" },
    canada: { coords: [56.1, -106.3], title: "Канада", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> требуется (туристическая или eTA при наличии других виз)</p><p>📋 <strong>Документы:</strong> биометрия, подтверждение финансов, цель поездки, связи с родиной</p><p>⏱️ <strong>Срок:</strong> рассмотрение 2-8 недель</p><p>💡 <strong>Совет:</strong> подавайтесь онлайн, указывайте подробный маршрут и подтверждение возвращения</p>" },
    argentina: { coords: [-34.6, -58.4], title: "Аргентина", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p> <strong>Срок:</strong> до 90 дней в течение 180 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, обратный билет, подтверждение финансов</p><p>💡 <strong>Совет:</strong> при въезде могут попросить показать бронь отеля и медицинскую страховку</p>" },
    venezuela: { coords: [10.5, -66.9], title: "Венесуэла", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 90 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, обратный билет, подтверждение финансов</p><p>💡 <strong>Совет:</strong> следите за актуальными рекомендациями МИД из-за нестабильной ситуации в стране</p>" },
    belarus: { coords: [53.9, 27.5], title: "Беларусь", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна, въезд по внутреннему паспорту РФ</p><p>📅 <strong>Срок:</strong> без ограничений</p><p>📋 <strong>Требования:</strong> документ, удостоверяющий личность</p><p> <strong>Совет:</strong> при перелёте из РФ рейсы считаются внутренними, паспортный контроль не требуется</p>" },
    uzbekistan: { coords: [41.3, 64.5], title: "Узбекистан", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 60 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, регистрация в ОВИР при пребывании свыше 30 дней</p><p>💡 <strong>Совет:</strong> сохраняйте миграционную карту на всё время пребывания — она нужна при выезде</p>" },
    tajikistan: { coords: [38.5, 71.2], title: "Таджикистан", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 30 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, регистрация при пребывании свыше 30 дней</p><p> <strong>Совет:</strong> для посещения Горно-Бадахшанской области требуется отдельное разрешение (GBAO permit)</p>" },
    turkmenistan: { coords: [37.9, 58.4], title: "Туркменистан", visaType: 'medium', text: "<p>🛂 <strong>Виза:</strong> требуется туристическая или транзитная</p><p>📅 <strong>Срок:</strong> туристическая — до 10 дней (только с гидом), транзитная — 3-5 дней</p><p>📋 <strong>Требования:</strong> приглашение от аккредитованной турфирмы или виза третьей страны для транзита</p><p>💡 <strong>Совет:</strong> самостоятельный туризм ограничен, уточняйте правила въезда через консульство заранее</p>" },
    kyrgyzstan: { coords: [42.8, 74.6], title: "Киргизия", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 60 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, регистрация при пребывании свыше 30 дней</p><p>💡 <strong>Совет:</strong> миграционная карта выдаётся на границе, не теряйте её до выезда из страны</p>" },
    thailand: { coords: [13.7, 100.5], title: "Таиланд", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ</p><p>📅 <strong>Срок:</strong> до 60 дней (штамп по прилёту)</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ месяцев), обратный билет, подтверждение финансов (~10 000 бат на человека)</p><p>💡 <strong>Совет:</strong> имейте при себе электронную бронь отеля и обратный билет — на паспортном контроле спрашивают часто</p>" },
    poland: { coords: [52.2, 21.0], title: "Польша", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> шенгенская (туристические визы практически приостановлены)</p><p>📋 <strong>Требования:</strong> биометрический загранпаспорт, веская цель (бизнес/учёба/семья)</p><p>⚠️ <strong>Ограничения:</strong> сухопутная граница закрыта, въезд возможен только через третьи страны</p><p>💡 <strong>Совет:</strong> уточняйте актуальные правила на сайте консульства, туризм сильно ограничен</p>" },
    uk: { coords: [51.5, -0.1], title: "Великобритания", visaType: 'hard', text: "<p> <strong>Виза:</strong> требуется национальная виза UK (не Шенген)</p><p>📋 <strong>Документы:</strong> подтверждение финансов за 6 мес., цель поездки, бронь отелей, обратный билет</p><p>⏱️ <strong>Срок:</strong> рассмотрение 3-8 недель</p><p>💡 <strong>Совет:</strong> UK требует детального финансового отчёта и чёткого маршрута, отказы часты при неполном пакете</p>" },
    france: { coords: [48.8, 2.3], title: "Франция", visaType: 'medium', text: "<p> <strong>Виза:</strong> шенгенская (выдаётся, но преимущественно однократная)</p><p>📋 <strong>Требования:</strong> биометрический паспорт, страховка, подтверждение финансов и проживания</p><p>⏱️ <strong>Срок:</strong> рассмотрение 5-15 дней</p><p>💡 <strong>Совет:</strong> France остаётся одной из самых лояльных стран к туристам из РФ, подавайтесь заранее</p>" },
    germany: { coords: [52.5, 13.4], title: "Германия", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> шенгенская (с 01.01.2026 требует строго биометрический паспорт)</p><p>📋 <strong>Документы:</strong> приглашение или детальный маршрут, страховка, финансовые гарантии</p><p>⚠️ <strong>Ограничения:</strong> туристические визы выдаются крайне редко, приоритет — работа/учёба</p><p>💡 <strong>Совет:</strong> небиометрические паспорта старого образца не принимаются</p>" },
    czechia: { coords: [50.0, 14.4], title: "Чехия", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> шенгенская (туристические визы приостановлены)</p><p>📋 <strong>Требования:</strong> принимаются только визы для работы, учёбы, бизнеса или гуманитарных целей</p><p>⚠️ <strong>Ограничения:</strong> требуется биометрический паспорт, строгий контроль на границе</p><p>💡 <strong>Совет:</strong> уточняйте категории разрешённых виз на сайте консульства ЧР</p>" },
    italy: { coords: [41.9, 12.5], title: "Италия", visaType: 'medium', text: "<p>🛂 <strong>Виза:</strong> шенгенская (выдаётся, но сроки рассмотрения увеличены)</p><p>📋 <strong>Требования:</strong> биометрический паспорт, бронь отелей, авиабилеты, страховка</p><p>⏱️ <strong>Срок:</strong> рассмотрение до 30 дней</p><p>💡 <strong>Совет:</strong> Italy остаётся популярным направлением, подавайтесь минимум за 1-2 месяца до поездки</p>" },
    sweden: { coords: [59.3, 18.1], title: "Швеция", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> шенгенская (практически не выдаётся для туризма)</p><p>📋 <strong>Требования:</strong> требуется веская причина (бизнес, учёба, спорт, культура)</p><p>⚠️ <strong>Ограничения:</strong> высокий процент отказов, строгая проверка финансовых документов</p><p>💡 <strong>Совет:</strong> тщательно готовьте пакет документов, указывайте чёткую цель поездки</p>" },
    finland: { coords: [60.1, 24.9], title: "Финляндия", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> шенгенская (туристические визы приостановлены)</p><p>⚠️ <strong>Ограничения:</strong> сухопутная граница с РФ закрыта, въезд возможен только по воздуху/морю</p><p>📋 <strong>Требования:</strong> визы выдаются преимущественно для работы, учёбы и семьи</p><p>💡 <strong>Совет:</strong> проверяйте актуальный статус границы на сайте МИД Финляндии</p>" },
    norway: { coords: [59.9, 10.7], title: "Норвегия", visaType: 'hard', text: "<p>🛂 <strong>Виза:</strong> шенгенская (выдаётся ограниченно)</p><p>📋 <strong>Требования:</strong> биометрический паспорт, подробный маршрут, подтверждение финансов</p><p>⚠️ <strong>Ограничения:</strong> высокий процент отказов для туристов из РФ, приоритет — деловые/учебные цели</p><p>💡 <strong>Совет:</strong> Норвегия входит в Шенген, но не в ЕС — правила могут отличаться, уточняйте заранее</p>" },
    north_korea: { coords: [39.0, 125.7], title: "КНДР", visaType: 'medium', text: "<p>🛂 <strong>Виза:</strong> упрощённый въезд для организованных групп (безвиз по списку)</p><p>📋 <strong>Требования:</strong> оформление через аккредитованного туроператора, загранпаспорт, групповой список</p><p>⚠️ <strong>Ограничения:</strong> обязательное сопровождение гидов, запрет на самостоятельное перемещение, ограничения на съёмку</p><p>💡 <strong>Совет:</strong> уточняйте актуальные правила въезда у туроператора — условия могут меняться в зависимости от международной обстановки</p>" },
    south_korea: { coords: [37.5, 126.9], title: "Республика Корея", visaType: 'medium', text: "<p> <strong>Виза:</strong> требуется (туристическая или электронная)</p><p>📋 <strong>Документы:</strong> загранпаспорт, подтверждение финансов, бронь отелей, обратный билет</p><p>⏱️ <strong>Срок:</strong> рассмотрение 3-10 рабочих дней</p><p>💡 <strong>Совет:</strong> следите за обновлениями по системе K-ETA — условия въезда могут меняться</p>" },
    iran: { coords: [35.6, 51.3], title: "Иран", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> по прилёту или электронная (e-visa) до 30 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт, обратный билет, бронь отеля, медицинская страховка</p><p>💡 <strong>Совет:</strong> для женщин рекомендуется иметь платок (хиджаб), соблюдайте местные нормы одежды и поведения</p>" },
    malaysia: { coords: [3.1, 101.6], title: "Малайзия", visaType: 'easy', text: "<p>🛂 <strong>Виза:</strong> не нужна для граждан РФ до 30 дней</p><p>📋 <strong>Требования:</strong> загранпаспорт (6+ мес.), обратный билет, подтверждение финансов (~$500)</p><p>💡 <strong>Совет:</strong> при въезде могут попросить показать бронь жилья и достаточные средства на время пребывания</p>" }
};

let myMap;
let guestViewedCountries = new Set();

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

        pl.properties.set('countryKey', key);

        pl.events.add('click', function () {
            openCountryModal(key);

        });

        pl.events.add('mouseenter', function () {
            if (currentLang === 'en' && countryNamesEn[key]) {
                tooltip.textContent = countryNamesEn[key];
            } else {
                tooltip.textContent = c.title;
            }
            tooltip.style.display = 'block';
        });

        pl.events.add('mouseleave', function () {
            tooltip.style.display = 'none';
        });

        myMap.geoObjects.add(pl);
    });

    setupFavoriteButton();  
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

// Функция открытия модального окна страны
function openCountryModal(countryKey) {
    if (!countryData[countryKey]) return;
    
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser && guestViewedCountries.size >= 1) {
        const limitModal = document.getElementById('limitModal');
        if (limitModal) limitModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        return;
    }
    
    if (!currentUser) {
        guestViewedCountries.add(countryKey);
    }
    
    const country = countryData[countryKey];
    
    let displayTitle = country.title;
    if (currentLang === 'en' && countryNamesEn[countryKey]) {
        displayTitle = countryNamesEn[countryKey];
    }
    
    let displayText = country.text;
    if (currentLang === 'en' && countryTextsEn && countryTextsEn[countryKey]) {
        displayText = countryTextsEn[countryKey];
    }
    
    if (title) {
        title.textContent = '';
        title.style.animation = 'none';
        setTimeout(() => {
            title.textContent = displayTitle;
            title.style.animation = 'shine-rtl 2.5s linear infinite';
        }, 10);
    }
    
    if (content) {
        content.style.opacity = '0';
        content.innerHTML = displayText;
        setTimeout(() => {
            content.style.transition = 'opacity 0.3s ease';
            content.style.opacity = '1';
        }, 100);
    }
    
    if (modal) {
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
    }
    
    const infoPopupEl = document.getElementById("infoPopup");
    if (infoPopupEl) infoPopupEl.classList.remove("show");

    // Сохраняем текущую страну
    modal.dataset.currentCountry = countryKey;

    // Обновляем кнопку избранного если пользователь авторизован
    if (localStorage.getItem('currentUser')) {
        updateFavoriteButton(countryKey);
}
}

// Функция закрытия модального окна страны
function closeCountryModal() {
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "";
    }
    if (title) title.style.animation = 'none';
    if (content) content.style.opacity = '1';
}

// Обработчик крестика
const closeSpan = document.querySelector(".close");
if (closeSpan) {
    closeSpan.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        closeCountryModal();
    };
}

// Закрытие по клику вне окна
window.onclick = function(event) {
    if (event.target === modal) {
        closeCountryModal();
    }
};

// Закрытие по ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCountryModal();
        const infoPopupEl = document.getElementById("infoPopup");
        if (infoPopupEl) infoPopupEl.classList.remove("show");
    }
});

// Информационный попап
function closeInfoPopup() {
    const infoPopupEl = document.getElementById("infoPopup");
    if (infoPopupEl) {
        infoPopupEl.classList.remove("show");
        infoPopupEl.setAttribute("aria-hidden", "true");
    }
}

if (infoBtn) {
    infoBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const infoPopupEl = document.getElementById("infoPopup");
        if (infoPopupEl) {
            infoPopupEl.classList.toggle("show");
            infoPopupEl.setAttribute(
                "aria-hidden",
                infoPopupEl.classList.contains("show") ? "false" : "true"
            );
        }
    });
}

document.addEventListener("click", (e) => {
    const infoPopupEl = document.getElementById("infoPopup");
    if (infoPopupEl && !infoPopupEl.contains(e.target) && infoBtn && !infoBtn.contains(e.target)) {
        closeInfoPopup();
    }
});

window.addEventListener('resize', function() {
    if (myMap) {
        myMap.container.fitToViewport();
    }
});


// Слушаем изменения языка
window.addEventListener('languageChanged', function(e) {
  console.log('Language changed in script.js:', e.detail.lang);
  currentLang = e.detail.lang;
  
  // Обновляем тултип если он виден
  if (tooltip && tooltip.style.display === 'block' && tooltip.dataset.countryKey) {
    const key = tooltip.dataset.countryKey;
    if (currentLang === 'en' && countryNamesEn[key]) {
      tooltip.textContent = countryNamesEn[key];
    } else if (countryData[key]) {
      tooltip.textContent = countryData[key].title;
    }
  }
});

// ===== ФУНКЦИИ ДЛЯ ИЗБРАННОГО =====

// Обновление состояния кнопки избранного
function updateFavoriteButton(countryKey) {
    const favoriteBtn = document.getElementById('favoriteBtn');
    if (!favoriteBtn) return;
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        favoriteBtn.style.display = 'none';
        return;
    }
    
    favoriteBtn.style.display = 'flex';
    
    // Проверяем, есть ли страна в избранном
    fetch(`/api/favorites/check/${user.id}/${countryKey}`)
        .then(res => res.json())
        .then(data => {
            if (data.isFavorite) {
                favoriteBtn.innerHTML = '<span class="heart-icon">❤️</span><span class="favorite-text">В избранном</span>';
                favoriteBtn.classList.add('active');
            } else {
                favoriteBtn.innerHTML = '<span class="heart-icon">🤍</span><span class="favorite-text">Добавить в избранное</span>';
                favoriteBtn.classList.remove('active');
            }
        })
        .catch(err => console.error('Error checking favorite:', err));
}

// Обработчик клика по кнопке избранного
function setupFavoriteButton() {
    const favoriteBtn = document.getElementById('favoriteBtn');
    if (!favoriteBtn) return;
    
    favoriteBtn.addEventListener('click', function() {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user) {
            if (typeof openAuthModal === 'function') openAuthModal('limitModal');
            return;
        }
        
        const countryKey = modal.dataset.currentCountry;
        if (!countryKey) return;
        
        const country = countryData[countryKey];
        const visaType = country?.visaType || 'easy';
        const isFavorite = favoriteBtn.classList.contains('active');
        
        const url = isFavorite ? '/api/favorites/remove' : '/api/favorites/add';
        const method = isFavorite ? 'DELETE' : 'POST';
        
        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                userId: user.id, 
                countryKey: countryKey,
                visaType: visaType
            })
        })
        .then(res => res.json())
        .then(data => {
            updateFavoriteButton(countryKey);
            // Если открыто модальное избранного — обновляем список
            const favModal = document.getElementById('favoritesModal');
            if (favModal && favModal.style.display === 'block') {
                loadFavorites(user.id);
            }
        })
        .catch(err => console.error('Error:', err));
    });
}

// Загрузка списка избранного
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


const supportBtn = document.getElementById('supportBtn');
const supportPopup = document.getElementById('supportPopup');
const supportClose = document.querySelector('.support-popup__close');

if (supportBtn && supportPopup) {
    // Открытие/закрытие по кнопке
    supportBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        supportPopup.classList.toggle('show');
        supportPopup.setAttribute('aria-hidden', !supportPopup.classList.contains('show'));
    });

    // Закрытие по крестику
    if (supportClose) {
        supportClose.addEventListener('click', function(e) {
            e.stopPropagation();
            supportPopup.classList.remove('show');
            supportPopup.setAttribute('aria-hidden', 'true');
        });
    }

    // Закрытие по клику вне попапа
    document.addEventListener('click', function(e) {
        if (supportPopup.classList.contains('show') && 
            !supportPopup.contains(e.target) && 
            !supportBtn.contains(e.target)) {
            supportPopup.classList.remove('show');
            supportPopup.setAttribute('aria-hidden', 'true');
        }
    });

    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && supportPopup.classList.contains('show')) {
            supportPopup.classList.remove('show');
            supportPopup.setAttribute('aria-hidden', 'true');
        }
    });
}


// Экспорт функций
window.updateFavoriteButton = updateFavoriteButton;
window.setupFavoriteButton = setupFavoriteButton;
window.loadFavorites = loadFavorites;
window.viewFavoriteCountry = viewFavoriteCountry;
window.removeFromFavorites = removeFromFavorites;
window.openFavoritesModal = openFavoritesModal;
window.closeFavoritesModal = closeFavoritesModal;