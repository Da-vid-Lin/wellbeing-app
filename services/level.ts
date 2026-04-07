// ============================================================================
// LEVEL CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

export async function createLevel(db: Database, level: number, xp: number): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO level (level, xp, createdAt) VALUES (?, ?, ?)',
        [level, xp, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getLevel(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM level WHERE id = ?', [id]);
}

export async function getAllLevels(db: Database) {
    return db.getAllAsync('SELECT * FROM level ORDER BY createdAt DESC');
}

export async function updateLevel(db: Database, id: number, level: number, xp: number): Promise<number> {
    const result = await db.runAsync(
        'UPDATE level SET level = ?, xp = ? WHERE id = ?',
        [level, xp, id]
    );
    return result.changes;
}

export async function deleteLevel(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM level WHERE id = ?', [id]);
    return result.changes;
}

