const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

// Удаляем старый файл БД, если он существует
const fs = require('fs');
const dbPath = './Script.sqlite';
if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath);
    console.log(' Старая БД удалена');
}

// Создаем новую базу данных
const db = new sqlite3.Database('./Script.sqlite');

// Создаем таблицы
db.serialize(() => {
    // Таблица User (без Email для простоты)
    db.run(`CREATE TABLE User (
        UserID INTEGER PRIMARY KEY AUTOINCREMENT,
        Name TEXT NOT NULL UNIQUE,
        Password TEXT NOT NULL
    )`);
    
    // Таблица Country
    db.run(`CREATE TABLE Country (
        CountryID INTEGER PRIMARY KEY AUTOINCREMENT,
        Name TEXT NOT NULL UNIQUE,
        Descriptions TEXT
    )`);
    
    // Таблица Visa
    db.run(`CREATE TABLE Visa (
        VisaID INTEGER PRIMARY KEY AUTOINCREMENT,
        Type_Visa TEXT NOT NULL,
        Descriptions TEXT
    )`);
    
    // Таблица Favourite
    db.run(`CREATE TABLE Favourite (
        FavouriteID INTEGER PRIMARY KEY AUTOINCREMENT,
        Visa INTEGER NOT NULL,
        Country INTEGER NOT NULL,
        FOREIGN KEY (Visa) REFERENCES Visa(VisaID) ON DELETE CASCADE,
        FOREIGN KEY (Country) REFERENCES Country(CountryID) ON DELETE CASCADE
    )`);
    
    // Таблица FavouriteIDUser
    db.run(`CREATE TABLE FavouriteIDUser (
        FavUserID INTEGER PRIMARY KEY AUTOINCREMENT,
        FavouriteID INTEGER NOT NULL,
        User INTEGER NOT NULL,
        FOREIGN KEY (FavouriteID) REFERENCES Favourite(FavouriteID) ON DELETE CASCADE,
        FOREIGN KEY (User) REFERENCES User(UserID) ON DELETE CASCADE
    )`);
    
    console.log('✅ Таблицы созданы');
    
    // Добавляем тестового пользователя (пароль: admin123)
    const hashedPassword = bcrypt.hashSync('admin123', 10);
    db.run(`INSERT INTO User (Name, Password) VALUES (?, ?)`, 
        ['admin', hashedPassword], 
        function(err) {
            if (err) {
                console.log(' Пользователь admin уже существует');
            } else {
                console.log(' Тестовый пользователь создан: admin / admin123');
            }
        }
    );
    
    // Добавляем несколько стран для примера
    const countries = [
        'Россия', 'Турция', 'Египет', 'Таиланд', 'ОАЭ'
    ];
    
    countries.forEach(country => {
        db.run(`INSERT OR IGNORE INTO Country (Name) VALUES (?)`, [country]);
    });
    
    console.log(' Демо-данные добавлены');
});

db.close(() => {
    console.log(' База данных успешно создана!');
    console.log(' Файл: Script.sqlite');
});