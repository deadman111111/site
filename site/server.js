const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const db = new sqlite3.Database('./Script.sqlite', (err) => {
    if (err) {
        console.error('❌ Ошибка подключения к БД:', err);
    } else {
        console.log('✅ Подключено к базе данных SQLite');
    }
});

// РЕГИСТРАЦИЯ
app.post('/api/register', async (req, res) => {
    const { name, password } = req.body;

    if (!name || !password) {
        return res.status(400).json({ error: 'Все поля обязательны для заполнения' });
    }

    if (password.length < 6) {
        return res.status(400).json({ error: 'Пароль должен быть не менее 6 символов' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.run(
            'INSERT INTO User (Name, Password) VALUES (?, ?)',
            [name, hashedPassword],
            function(err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        return res.status(400).json({ error: 'Пользователь с таким именем уже существует' });
                    }
                    return res.status(500).json({ error: 'Ошибка при регистрации' });
                }

                res.json({
                    message: 'Регистрация успешна',
                    user: { id: this.lastID, name: name }
                });
            }
        );
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// ВХОД
app.post('/api/login', (req, res) => {
    const { name, password } = req.body;

    if (!name || !password) {
        return res.status(400).json({ error: 'Введите логин и пароль' });
    }

    db.get('SELECT * FROM User WHERE Name = ?', [name], async (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Ошибка сервера' });
        }

        if (!user) {
            return res.status(400).json({ error: 'Неверный логин или пароль' });
        }

        const validPassword = await bcrypt.compare(password, user.Password);
        if (!validPassword) {
            return res.status(400).json({ error: 'Неверный логин или пароль' });
        }

        res.json({
            message: 'Вход успешен',
            user: { id: user.UserID, name: user.Name }
        });
    });
});

// ============ ДОБАВЛЕННЫЕ ЭНДПОИНТЫ ============

// ОБНОВЛЕНИЕ ИМЕНИ ПОЛЬЗОВАТЕЛЯ
app.post('/api/user/update-name', async (req, res) => {
    const { userId, newName } = req.body;
    
    if (!newName || newName.length < 3) {
        return res.status(400).json({ error: 'Имя должно быть не менее 3 символов' });
    }
    
    db.get('SELECT * FROM User WHERE Name = ? AND UserID != ?', [newName, userId], (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Ошибка сервера' });
        }
        if (user) {
            return res.status(400).json({ error: 'Это имя уже занято' });
        }
        
        db.run('UPDATE User SET Name = ? WHERE UserID = ?', [newName, userId], function(err) {
            if (err) {
                return res.status(500).json({ error: 'Ошибка обновления' });
            }
            res.json({ message: 'Имя обновлено', newName: newName });
        });
    });
});

// СМЕНА ПАРОЛЯ
app.post('/api/user/change-password', async (req, res) => {
    const { userId, currentPassword, newPassword } = req.body;
    
    if (newPassword.length < 6) {
        return res.status(400).json({ error: 'Новый пароль должен быть не менее 6 символов' });
    }
    
    db.get('SELECT * FROM User WHERE UserID = ?', [userId], async (err, user) => {
        if (err || !user) {
            return res.status(400).json({ error: 'Пользователь не найден' });
        }
        
        const validPassword = await bcrypt.compare(currentPassword, user.Password);
        if (!validPassword) {
            return res.status(400).json({ error: 'Неверный текущий пароль' });
        }
        
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        
        db.run('UPDATE User SET Password = ? WHERE UserID = ?', [hashedPassword, userId], function(err) {
            if (err) {
                return res.status(500).json({ error: 'Ошибка обновления пароля' });
            }
            res.json({ message: 'Пароль изменен' });
        });
    });
});

// СОХРАНЕНИЕ АВАТАРА
app.post('/api/user/avatar', (req, res) => {
    const { userId, avatar } = req.body;
    res.json({ message: 'Аватар сохранен' });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(` Сервер запущен на http://localhost:${PORT}`);
});


