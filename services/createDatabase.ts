import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

export async function initializeDatabase(): Promise<Database> {
    const db = await SQLite.openDatabaseAsync('app.db');

    await db.execAsync(`CREATE TABLE IF NOT EXISTS mood (
        id INTEGER PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS schedule (
        id INTEGER PRIMARY KEY NOT NULL,
        label TEXT NOT NULL,
        createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS level (
        id INTEGER PRIMARY KEY NOT NULL,
        level INTEGER NOT NULL,
        xp INTEGER NOT NULL,
        createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS advice (
        id INTEGER PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        link TEXT,
        bookmarked INTEGER DEFAULT 0,
        createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS journal (
        id INTEGER PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        password TEXT,
        createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sleeplog (
        id INTEGER PRIMARY KEY NOT NULL,
        sleepTime INTEGER NOT NULL,
        wakeTime INTEGER NOT NULL,
        createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS moodlog (
        id INTEGER PRIMARY KEY NOT NULL,
        moodId INTEGER NOT NULL,
        createdAt INTEGER NOT NULL,
        FOREIGN KEY (moodId) REFERENCES mood(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS routine (
        id INTEGER PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        start TEXT NOT NULL,
        end TEXT NOT NULL,
        interval TEXT NOT NULL,
        scheduleId INTEGER NOT NULL,
        marked INTEGER DEFAULT 0,
        createdAt INTEGER NOT NULL,
        FOREIGN KEY (scheduleId) REFERENCES schedule(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS task (
        id INTEGER PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        completionDate INTEGER,
        marked INTEGER DEFAULT 0,
        createdAt INTEGER NOT NULL
    );`);

    return db;
}
