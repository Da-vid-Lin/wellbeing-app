// ============================================================================
// SCHEDULE CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

export async function createSchedule(db: Database, label: string): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO schedule (label, createdAt) VALUES (?, ?)',
        [label, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getSchedule(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM schedule WHERE id = ?', [id]);
}

export async function getAllSchedules(db: Database) {
    return db.getAllAsync('SELECT * FROM schedule ORDER BY createdAt DESC');
}

export async function updateSchedule(db: Database, id: number, label: string): Promise<number> {
    const result = await db.runAsync(
        'UPDATE schedule SET label = ? WHERE id = ?',
        [label, id]
    );
    return result.changes;
}

export async function deleteSchedule(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM schedule WHERE id = ?', [id]);
    return result.changes;
}
