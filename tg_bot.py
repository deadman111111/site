# ==============================
# Telegram Travel Helper Bot
# Python + aiogram 3.x
# ==============================

import asyncio
from aiogram import Bot, Dispatcher, F
from aiogram.types import (
    Message,
    ReplyKeyboardMarkup,
    KeyboardButton,
    ReplyKeyboardRemove
)
from aiogram.filters import CommandStart
from aiogram.fsm.state import StatesGroup, State
from aiogram.fsm.context import FSMContext
from aiogram.fsm.storage.memory import MemoryStorage

# ==============================
# TOKEN
# ==============================

TOKEN = "8557884792:AAEjMYzTSU3tzVQU_rDxC_8QI_U4i6D0dXU"

bot = Bot(token=TOKEN)
dp = Dispatcher(storage=MemoryStorage())

# ==============================
# MENU BUTTONS
# ==============================

main_keyboard = ReplyKeyboardMarkup(
    keyboard=[
        [KeyboardButton(text="🌍 Помощь в выборе страны")],
        [KeyboardButton(text="📞 Связь со специалистом")],
        [KeyboardButton(text="❓ Частые вопросы")],
        [KeyboardButton(text="🐞 Отправить баг-репорт")]
    ],
    resize_keyboard=True
)

countries_keyboard = ReplyKeyboardMarkup(
    keyboard=[
        [KeyboardButton(text="🇹🇷 Турция"), KeyboardButton(text="🇦🇪 ОАЭ")],
        [KeyboardButton(text="🇹🇭 Таиланд"), KeyboardButton(text="🇪🇬 Египет")],
        [KeyboardButton(text="🇮🇹 Италия"), KeyboardButton(text="🇪🇸 Испания")],
        [KeyboardButton(text="🇫🇷 Франция"), KeyboardButton(text="🇯🇵 Япония")],
        [KeyboardButton(text="🇮🇩 Бали"), KeyboardButton(text="🇲🇻 Мальдивы")],
        [KeyboardButton(text="🔙 Назад")]
    ],
    resize_keyboard=True
)

# ==============================
# STATES
# ==============================

class BugReport(StatesGroup):
    name = State()
    problem = State()
    device = State()
    screenshot = State()

# ==============================
# COUNTRY DESCRIPTIONS
# ==============================

countries_info = {
    "🇹🇷 Турция": """
🇹🇷 Турция

• Безвизовый въезд для многих стран
• Отлично подходит для пляжного отдыха
• Лучшее время: май–октябрь
• Средний бюджет: $$
""",

    "🇦🇪 ОАЭ": """
🇦🇪 ОАЭ

• Современные города и люксовый отдых
• Популярно: Дубай, Абу-Даби
• Возможна виза
• Средний бюджет: $$$
""",

    "🇹🇭 Таиланд": """
🇹🇭 Таиланд

• Тёплый климат круглый год
• Доступные цены
• Лучшие курорты: Пхукет, Самуи
• Отлично для зимовки
""",

    "🇪🇬 Египет": """
🇪🇬 Египет

• Красное море и дайвинг
• Доступный отдых
• Популярно: Хургада, Шарм-эль-Шейх
""",

    "🇮🇹 Италия": """
🇮🇹 Италия

• Архитектура, море, кухня
• Нужна шенгенская виза
• Отлично для экскурсионного отдыха
""",

    "🇪🇸 Испания": """
🇪🇸 Испания

• Пляжи и ночная жизнь
• Барселона, Мадрид, Ибица
• Нужна шенгенская виза
""",

    "🇫🇷 Франция": """
🇫🇷 Франция

• Париж, Лазурный берег
• Романтический отдых
• Требуется шенгенская виза
""",

    "🇯🇵 Япония": """
🇯🇵 Япония

• Технологии и культура
• Лучшее время: весна
• Обычно требуется виза
""",

    "🇮🇩 Бали": """
🇮🇩 Бали

• Райские пляжи
• Серфинг и природа
• Отлично подходит для длительного отдыха
""",

    "🇲🇻 Мальдивы": """
🇲🇻 Мальдивы

• Роскошный отдых
• Виллы на воде
• Идеально для медового месяца
"""
}

# ==============================
# START
# ==============================

@dp.message(CommandStart())
async def start(message: Message):
    await message.answer(
        "✈️ Добро пожаловать в Travel Helper Bot!\n\n"
        "Мы поможем подобрать страну для отдыха, "
        "расскажем про визы и ответим на вопросы.",
        reply_markup=main_keyboard
    )

# ==============================
# COUNTRY HELP
# ==============================

@dp.message(F.text == "🌍 Помощь в выборе страны")
async def countries(message: Message):
    await message.answer(
        "🌍 Выберите страну:",
        reply_markup=countries_keyboard
    )

@dp.message(F.text.in_(countries_info.keys()))
async def show_country(message: Message):
    await message.answer(countries_info[message.text])

# ==============================
# SPECIALIST
# ==============================

@dp.message(F.text == "📞 Связь со специалистом")
async def specialist(message: Message):
    text = """
👨‍💼 Наш специалист поможет:

• подобрать страну
• рассчитать бюджет
• проверить визовые требования
• подобрать отель и билеты

📞 Контакты:

Telegram: @travel_support_manager
Email: support@travelhelp.com
Телефон: +1 (555) 123-45-67
"""

    await message.answer(text)

# ==============================
# FAQ
# ==============================

@dp.message(F.text == "❓ Частые вопросы")
async def faq(message: Message):
    text = """
❓ Частые вопросы

1. Нужна ли виза?
— Зависит от страны и вашего гражданства.

2. Поможете подобрать отдых под бюджет?
— Да, от эконом до premium.

3. Сколько занимает подбор тура?
— Обычно 10–30 минут.

4. Помогаете с билетами?
— Да.

5. Можно путешествовать с детьми?
— Конечно.
"""

    await message.answer(text)

# ==============================
# BUG REPORT
# ==============================

@dp.message(F.text == "🐞 Отправить баг-репорт")
async def bug_start(message: Message, state: FSMContext):
    await state.set_state(BugReport.name)
    await message.answer(
        "Введите ваше имя:",
        reply_markup=ReplyKeyboardRemove()
    )

@dp.message(BugReport.name)
async def bug_name(message: Message, state: FSMContext):
    await state.update_data(name=message.text)
    await state.set_state(BugReport.problem)

    await message.answer("Опишите проблему:")

@dp.message(BugReport.problem)
async def bug_problem(message: Message, state: FSMContext):
    await state.update_data(problem=message.text)
    await state.set_state(BugReport.device)

    await message.answer(
        "На каком устройстве возникла ошибка?\n\n"
        "• Android\n"
        "• iPhone\n"
        "• ПК\n"
        "• Другое"
    )

@dp.message(BugReport.device)
async def bug_device(message: Message, state: FSMContext):
    await state.update_data(device=message.text)
    await state.set_state(BugReport.screenshot)

    await message.answer(
        "Отправьте скриншот ошибки или напишите 'нет'"
    )

@dp.message(BugReport.screenshot)
async def bug_finish(message: Message, state: FSMContext):
    data = await state.get_data()

    report = f"""
🐞 Новый баг-репорт

👤 Имя: {data['name']}
📱 Устройство: {data['device']}

📝 Проблема:
{data['problem']}
"""

    # ID администратора
    ADMIN_ID = 123456789

    await bot.send_message(ADMIN_ID, report)

    await message.answer(
        "✅ Спасибо! Ваш баг-репорт отправлен разработчикам.",
        reply_markup=main_keyboard
    )

    await state.clear()

# ==============================
# BACK BUTTON
# ==============================

@dp.message(F.text == "🔙 Назад")
async def back(message: Message):
    await message.answer(
        "Главное меню",
        reply_markup=main_keyboard
    )

# ==============================
# RUN BOT
# ==============================

async def main():
    print("Bot started...")
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())