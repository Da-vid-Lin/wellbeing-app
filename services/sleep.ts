// ============================================================================
// SLEEP LOG CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

export async function createSleepLog(
    db: Database,
    sleepTime: number,
    wakeTime: number
): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO sleeplog (sleepTime, wakeTime, createdAt) VALUES (?, ?, ?)',
        [sleepTime, wakeTime, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getSleepLog(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM sleeplog WHERE id = ?', [id]);
}

export async function getAllSleepLogs(db: Database) {
    return db.getAllAsync('SELECT * FROM sleeplog ORDER BY createdAt DESC');
}

export async function getSleepLogsByDateRange(
    db: Database,
    startTime: number,
    endTime: number
) {
    return db.getAllAsync(
        'SELECT * FROM sleeplog WHERE createdAt BETWEEN ? AND ? ORDER BY createdAt DESC',
        [startTime, endTime]
    );
}

export async function updateSleepLog(
    db: Database,
    id: number,
    sleepTime: number,
    wakeTime: number
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE sleeplog SET sleepTime = ?, wakeTime = ? WHERE id = ?',
        [sleepTime, wakeTime, id]
    );
    return result.changes;
}

export async function deleteSleepLog(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM sleeplog WHERE id = ?', [id]);
    return result.changes;
}

