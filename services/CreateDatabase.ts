import * as SQLite from 'expo-sqlite';

export async function initializeDatabase(): Promise<void> {
    const db = await SQLite.openDatabaseAsync('app.db', { useNewConnection: true });

    await db.execAsync(`CREATE TABLE IF NOT EXISTS mood (
        id INTEGER PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS schedule (
        id INTEGER PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        marked INTEGER DEFAULT 0,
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
        scheduleId INTEGER,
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
    );
    
    INSERT OR IGNORE INTO mood VALUES(1, 'happy', '1');
    INSERT OR IGNORE INTO mood VALUES(2, 'sad', '1');
    INSERT OR IGNORE INTO mood VALUES(3, 'bored', '1');
    INSERT OR IGNORE INTO mood VALUES(4, 'angry', '1');
    INSERT OR IGNORE INTO mood VALUES(5, 'tired', '1');
    INSERT OR IGNORE INTO mood VALUES(6, 'anxious', '1');
    
    `);
}


