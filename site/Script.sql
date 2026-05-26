-- Включаем поддержку внешних ключей (в SQLite по умолчанию она отключена)
--PRAGMA foreign_keys = ON;
--
-- 1. Таблица "Страны"
--CREATE TABLE Country (
--    CountryID INTEGER PRIMARY KEY AUTOINCREMENT,
--    Name  TEXT NOT NULL UNIQUE,
--    Descriptions TEXT
--);
--
-- 2. Таблица "Виза"
--CREATE TABLE Visa (
--    VisaID INTEGER PRIMARY KEY AUTOINCREMENT,
--    Type_Visa TEXT NOT NULL,
--    Descriptions TEXT
--);
--
-- 3. Таблица "Пользователь"
-- (PolID используется как первичный ключ, согласно описанию)
--CREATE TABLE User (
--    UserID INTEGER PRIMARY KEY AUTOINCREMENT,
--    Name TEXT NOT NULL,
--    Email TEXT UNIQUE
--);
--
-- 4. Таблица "Общее" (Связующая таблица между Странами и Визами)
--CREATE TABLE Общее (
--    ОбщееID INTEGER PRIMARY KEY AUTOINCREMENT,
--    СтраныID INTEGER NOT NULL,
--    ВизаID INTEGER NOT NULL,
--    FOREIGN KEY (СтраныID) REFERENCES Страны(СтраныID) ON DELETE CASCADE,
--    FOREIGN KEY (ВизаID) REFERENCES Виза(ВизаID) ON DELETE CASCADE
--);
--
-- 5. Таблица "Избранное" (Связь Пользователя и Общего)
--CREATE TABLE Favourite (
--    FavouriteID INTEGER PRIMARY KEY AUTOINCREMENT,
--    ОбщееID INTEGER NOT NULL,
--    User INTEGER NOT NULL,
--    FOREIGN KEY (ОбщееID) REFERENCES Общее(ОбщееID) ON DELETE CASCADE,
--    FOREIGN KEY (User) REFERENCES User(UserID) ON DELETE CASCADE
--);


PRAGMA foreign_keys = ON;

CREATE TABLE Country (
    CountryID INTEGER PRIMARY KEY AUTOINCREMENT,
    Name  TEXT NOT NULL UNIQUE,
    Descriptions TEXT
);


CREATE TABLE Visa (
    VisaID INTEGER PRIMARY KEY AUTOINCREMENT,
    Type_Visa TEXT NOT NULL,
    Descriptions TEXT
);

CREATE TABLE User (
    UserID INTEGER PRIMARY KEY AUTOINCREMENT,
    Name TEXT NOT NULL,
    Password TEXT NOT NULL
);


CREATE TABLE Favourite (
    FavouriteID INTEGER PRIMARY KEY AUTOINCREMENT,
    Visa INTEGER NOT NULL,
    Country INTEGER NOT NULL,
    FOREIGN KEY (Visa) REFERENCES Visa(VisaID) ON DELETE CASCADE,
    FOREIGN KEY (Country) REFERENCES Country(CountryID) ON DELETE CASCADE
);


CREATE TABLE FavouriteIDUser(
	FavUserID INTEGER PRIMARY KEY AUTOINCREMENT,
	FavouriteID INTEGER NOT NULL,
	User INTEGER NOT NULL,
    FOREIGN KEY (FavouriteID) REFERENCES Favourite(FavouriteID) ON DELETE CASCADE,
    FOREIGN KEY (User) REFERENCES User(UserID) ON DELETE CASCADE

)


