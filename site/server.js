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

// ===== ЭНДПОИНТЫ ДЛЯ ИЗБРАННОГО =====

// Получить все избранные страны пользователя
app.get('/api/favorites/:userId', (req, res) => {
    const { userId } = req.params;
    
    const query = `
        SELECT c.CountryID, c.Name as CountryName, c.Descriptions as CountryDescription,
               v.VisaID, v.Type_Visa, v.Descriptions as VisaDescription
        FROM Favourite f
        JOIN FavouriteIDUser fu ON f.FavouriteID = fu.FavouriteID
        JOIN Country c ON f.Country = c.CountryID
        JOIN Visa v ON f.Visa = v.VisaID
        WHERE fu.User = ?
    `;
    
    db.all(query, [userId], (err, rows) => {
        if (err) {
            console.error('Error loading favorites:', err);
            return res.status(500).json({ error: 'Ошибка сервера' });
        }
        
        const favorites = rows.map(row => ({
            countryKey: row.CountryName,
            countryName: row.CountryName,
            description: row.CountryDescription,
            visaType: row.Type_Visa || 'easy'
        }));
        
        res.json({ favorites });
    });
});

// Добавить страну в избранное
app.post('/api/favorites/add', (req, res) => {
    const { userId, countryKey, visaType } = req.body;
    
    if (!userId || !countryKey) {
        return res.status(400).json({ error: 'Неверные данные' });
    }
    
    // Ищем CountryID
    db.get('SELECT CountryID FROM Country WHERE Name = ?', [countryKey], (err, country) => {
        if (err || !country) {
            // Если страны нет в БД, создаём её
            db.run('INSERT INTO Country (Name, Descriptions) VALUES (?, ?)', 
                [countryKey, ''], function(err) {
                if (err) return res.status(500).json({ error: 'Ошибка при создании страны' });
                addFavorite(userId, this.lastID, visaType || 'easy', res);
            });
        } else {
            addFavorite(userId, country.CountryID, visaType || 'easy', res);
        }
    });
});

function addFavorite(userId, countryID, visaType, res) {
    // Ищем или создаём Visa
    db.get('SELECT VisaID FROM Visa WHERE Type_Visa = ?', [visaType], (err, visa) => {
        if (err || !visa) {
            db.run('INSERT INTO Visa (Type_Visa, Descriptions) VALUES (?, ?)', 
                [visaType, ''], function(err) {
                if (err) return res.status(500).json({ error: 'Ошибка при создании визы' });
                linkFavorite(userId, countryID, this.lastID, res);
            });
        } else {
            linkFavorite(userId, countryID, visa.VisaID, res);
        }
    });
}

function linkFavorite(userId, countryID, visaID, res) {
    // Проверяем, есть ли уже такая запись
    db.get('SELECT FavouriteID FROM Favourite WHERE Country = ? AND Visa = ?', 
        [countryID, visaID], (err, existing) => {
        
        if (err) return res.status(500).json({ error: 'Ошибка сервера' });
        
        if (existing) {
            // Проверяем, есть ли связь с пользователем
            db.get('SELECT * FROM FavouriteIDUser WHERE FavouriteID = ? AND User = ?',
                [existing.FavouriteID, userId], (err, link) => {
                
                if (link) {
                    return res.json({ message: 'Уже в избранном' });
                }
                
                // Добавляем связь
                db.run('INSERT INTO FavouriteIDUser (FavouriteID, User) VALUES (?, ?)',
                    [existing.FavouriteID, userId], function(err) {
                    if (err) return res.status(500).json({ error: 'Ошибка при добавлении' });
                    res.json({ message: 'Добавлено в избранное' });
                });
            });
        } else {
            // Создаём новую запись
            db.run('INSERT INTO Favourite (Visa, Country) VALUES (?, ?)',
                [visaID, countryID], function(err) {
                if (err) return res.status(500).json({ error: 'Ошибка при создании' });
                
                const favID = this.lastID;
                db.run('INSERT INTO FavouriteIDUser (FavouriteID, User) VALUES (?, ?)',
                    [favID, userId], function(err) {
                    if (err) return res.status(500).json({ error: 'Ошибка при добавлении' });
                    res.json({ message: 'Добавлено в избранное' });
                });
            });
        }
    });
}

// Удалить из избранного
app.delete('/api/favorites/remove', (req, res) => {
    const { userId, countryKey } = req.body;
    
    if (!userId || !countryKey) {
        return res.status(400).json({ error: 'Неверные данные' });
    }
    
    // Находим CountryID
    db.get('SELECT CountryID FROM Country WHERE Name = ?', [countryKey], (err, country) => {
        if (err || !country) {
            return res.status(404).json({ error: 'Страна не найдена' });
        }
        
        // Находим все Favourite для этой страны
        db.all('SELECT FavouriteID FROM Favourite WHERE Country = ?', [country.CountryID], (err, favorites) => {
            if (err) return res.status(500).json({ error: 'Ошибка сервера' });
            if (!favorites || favorites.length === 0) {
                return res.json({ message: 'Не в избранном' });
            }
            
            const favIDs = favorites.map(f => f.FavouriteID);
            const placeholders = favIDs.map(() => '?').join(',');
            
            // Удаляем связи пользователя
            db.run(`DELETE FROM FavouriteIDUser WHERE User = ? AND FavouriteID IN (${placeholders})`,
                [userId, ...favIDs], function(err) {
                if (err) return res.status(500).json({ error: 'Ошибка при удалении' });
                
                // Удаляем orphaned Favourite записи
                db.run(`DELETE FROM Favourite WHERE FavouriteID IN (${placeholders}) AND FavouriteID NOT IN (SELECT DISTINCT FavouriteID FROM FavouriteIDUser)`,
                    favIDs, function(err) {
                    if (err) console.error('Cleanup error:', err);
                    res.json({ message: 'Удалено из избранного' });
                });
            });
        });
    });
});

// Проверить, есть ли страна в избранном
app.get('/api/favorites/check/:userId/:countryKey', (req, res) => {
    const { userId, countryKey } = req.params;
    
    db.get(`
        SELECT f.FavouriteID 
        FROM Favourite f
        JOIN FavouriteIDUser fu ON f.FavouriteID = fu.FavouriteID
        JOIN Country c ON f.Country = c.CountryID
        WHERE fu.User = ? AND c.Name = ?
    `, [userId, countryKey], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Ошибка сервера' });
        }
        res.json({ isFavorite: !!row });
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(` Сервер запущен на http://localhost:${PORT}`);
});


