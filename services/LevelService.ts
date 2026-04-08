// ============================================================================
// LEVEL CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

const LEVEL_ID = 1; // Singleton ID

export async function initializeLevel(db: Database, level: number = 1, xp: number = 0): Promise<void> {
    const existingLevel = await db.getFirstAsync('SELECT * FROM level WHERE id = ?', [LEVEL_ID]);

    if (!existingLevel) {
        await db.runAsync(
            'INSERT INTO level (id, level, xp, createdAt) VALUES (?, ?, ?, ?)',
            [LEVEL_ID, level, xp, Date.now()]
        );
    }
}

export async function getLevel(db: Database): Promise<number> {
    const result = await db.getFirstAsync('SELECT level FROM level WHERE id = ?', [LEVEL_ID]);
    return result?.level || 1;
}

export async function setLevel(db: Database, level: number): Promise<number> {
    const result = await db.runAsync(
        'UPDATE level SET level = ? WHERE id = ?',
        [level, LEVEL_ID]
    );
    return result.changes;
}

export async function getXp(db: Database): Promise<number> {
    const result = await db.getFirstAsync('SELECT xp FROM level WHERE id = ?', [LEVEL_ID]);
    return result?.xp || 0;
}

export async function setXp(db: Database, xp: number): Promise<number> {
    const result = await db.runAsync(
        'UPDATE level SET xp = ? WHERE id = ?',
        [xp, LEVEL_ID]
    );
    return result.changes;
}

export async function getLevelData(db: Database) {
    return db.getFirstAsync('SELECT * FROM level WHERE id = ?', [LEVEL_ID]);
}

export async function updateLevelData(db: Database, level: number, xp: number): Promise<number> {
    const result = await db.runAsync(
        'UPDATE level SET level = ?, xp = ? WHERE id = ?',
        [level, xp, LEVEL_ID]
    );
    return result.changes;
}
