import os
import logging
from typing import Dict
from aiogram import Bot, Dispatcher, F, Router
from aiogram.filters import CommandStart
from aiogram.types import Message, CallbackQuery, ReplyKeyboardMarkup, KeyboardButton
from aiogram.fsm.storage.memory import MemoryStorage
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.utils.keyboard import InlineKeyboardBuilder
import asyncio
from aiogram.client.session.aiohttp import AiohttpSession
#TOKEN = os.getenv("BOT_TOKEN", "8557884792:AAEjMYzTSU3tzVQU_rDxc_8QI_U4I6D0dXU")
TOKEN = "8557884792:AAEjMYzTSU3tzVQU_rDxc_8QI_U4I6D0dXU"
ADMIN_IDS = [123456789]
STAFF_CATEGORIES = {
    "Техподдержка": 1001,
    "Бронирование": 1002,
    "Финансы": 1003,
}

logging.basicConfig(level=logging.INFO)

bot = Bot(token=TOKEN)
dp = Dispatcher(storage=MemoryStorage())
router = Router()

FAQ_DATA: Dict[str, str] = {
    "Как забронировать тур?": "Выберите направление, даты и оставьте заявку через сайт или менеджера.",
    "Как вернуть билет?": "Возврат зависит от тарифа. Напишите номер заказа в поддержку.",
    "Где узнать статус заявки?": "Статус заявки можно узнать по номеру брони у менеджера или в личном кабинете.",
}

class BugReport(StatesGroup):
    name = State()
    contact = State()
    category = State()
    description = State()
    screenshot = State()

class SupportRequest(StatesGroup):
    text = State()

def main_keyboard():
    return ReplyKeyboardMarkup(
        keyboard=[
            [KeyboardButton(text="Частые вопросы")],
            [KeyboardButton(text="Сообщить о баге")],
            [KeyboardButton(text="Связь с персоналом")],
        ],
        resize_keyboard=True
    )

def faq_keyboard():
    builder = InlineKeyboardBuilder()
    for q in FAQ_DATA.keys():
        builder.button(text=q, callback_data=f"faq:{q}")
    builder.adjust(1)
    return builder.as_markup()

def staff_keyboard():
    builder = InlineKeyboardBuilder()
    for cat in STAFF_CATEGORIES.keys():
        builder.button(text=cat, callback_data=f"staff:{cat}")
    builder.adjust(1)
    return builder.as_markup()

def bug_category_keyboard():
    builder = InlineKeyboardBuilder()
    for cat in ["Проблема с оплатой", "Ошибка в бронировании", "Ошибка интерфейса", "Другое"]:
        builder.button(text=cat, callback_data=f"bugcat:{cat}")
    builder.adjust(1)
    return builder.as_markup()

@router.message(CommandStart())
async def start(message: Message):
    await message.answer(
        "Здравствуйте! Я бот поддержки туристической компании. Выберите нужный раздел:",
        reply_markup=main_keyboard()
    )

@router.message(F.text == "Частые вопросы")
async def faq(message: Message):
    await message.answer("Выберите вопрос:", reply_markup=faq_keyboard())

@router.callback_query(F.data.startswith("faq:"))
async def faq_answer(callback: CallbackQuery):
    q = callback.data.split("faq:", 1)[1]
    await callback.message.answer(f"{q}\n\nОтвет: {FAQ_DATA.get(q, 'Ответ пока не найден.')}")
    await callback.answer()

@router.message(F.text == "Сообщить о баге")
async def bug_start(message: Message, state: FSMContext):
    await state.set_state(BugReport.name)
    await message.answer("Введите ваше имя:")

@router.message(BugReport.name)
async def bug_name(message: Message, state: FSMContext):
    await state.update_data(name=message.text)
    await state.set_state(BugReport.contact)
    await message.answer("Введите контакт для связи:")

@router.message(BugReport.contact)
async def bug_contact(message: Message, state: FSMContext):
    await state.update_data(contact=message.text)
    await state.set_state(BugReport.category)
    await message.answer("Выберите категорию бага:", reply_markup=bug_category_keyboard())

@router.callback_query(F.data.startswith("bugcat:"))
async def bug_category(callback: CallbackQuery, state: FSMContext):
    cat = callback.data.split("bugcat:", 1)[1]
    await state.update_data(category=cat)
    await state.set_state(BugReport.description)
    await callback.message.answer("Опишите баг подробно:")
    await callback.answer()

@router.message(BugReport.description)
async def bug_description(message: Message, state: FSMContext):
    await state.update_data(description=message.text)
    await state.set_state(BugReport.screenshot)
    await message.answer("Пришлите скриншот или напишите 'пропустить'.")

@router.message(BugReport.screenshot)
async def bug_screenshot(message: Message, state: FSMContext):
    data = await state.get_data()
    screenshot = "Не приложен"
    if message.photo:
        screenshot = f"Фото получено: {message.photo[-1].file_id}"
    elif message.text and message.text.lower() == "пропустить":
        screenshot = "Пропущено"

    report = (
        f"Новый баг-репорт:\n"
        f"Имя: {data.get('name')}\n"
        f"Контакт: {data.get('contact')}\n"
        f"Категория: {data.get('category')}\n"
        f"Описание: {data.get('description')}\n"
        f"Скриншот: {screenshot}"
    )

    for admin_id in ADMIN_IDS:
        try:
            await bot.send_message(admin_id, report)
        except Exception:
            pass

    await message.answer("Спасибо! Ваш баг-репорт отправлен в поддержку.", reply_markup=main_keyboard())
    await state.clear()

@router.message(F.text == "Связь с персоналом")
async def staff_start(message: Message):
    await message.answer("Выберите категорию персонала:", reply_markup=staff_keyboard())

@router.callback_query(F.data.startswith("staff:"))
async def staff_route(callback: CallbackQuery, state: FSMContext):
    cat = callback.data.split("staff:", 1)[1]
    await state.set_state(SupportRequest.text)
    await state.update_data(staff_category=cat)
    await callback.message.answer(f"Напишите ваш вопрос для категории: {cat}")
    await callback.answer()

@router.message(SupportRequest.text)
async def staff_forward(message: Message, state: FSMContext):
    data = await state.get_data()
    cat = data.get("staff_category", "Неизвестно")
    target_id = STAFF_CATEGORIES.get(cat)
    text = (
        f"Запрос в категорию {cat}\n"
        f"От пользователя: @{message.from_user.username or 'no_username'}\n"
        f"Текст: {message.text}"
    )

    if target_id:
        try:
            await bot.send_message(target_id, text)
        except Exception:
            pass

    await message.answer("Ваш запрос передан специалисту.", reply_markup=main_keyboard())
    await state.clear()

async def main():
    session = AiohttpSession()
    session._connector_init = {"ssl": False}

    bot = Bot(token=TOKEN, session=session)
    dp = Dispatcher()

    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())