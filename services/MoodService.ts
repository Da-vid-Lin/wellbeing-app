// ============================================================================
// MOOD LOG CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

export async function createMood(db: Database, name: string): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO mood (name, createdAt) VALUES (?, ?)',
        [name, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getAllMoods(db: Database) {
    return db.getAllAsync('SELECT * FROM mood ORDER BY createdAt DESC');
}

export async function createMoodLog(db: Database, moodId: number): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO moodlog (moodId, createdAt) VALUES (?, ?)',
        [moodId, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getMoodIDByName(db: Database, name: String) {
    return db.getFirstAsync('SELECT id FROM mood WHERE mood.name = ?', [name]);
}

export async function getMoodIDByNameCreateOtherwise(db: Database, name: string): Promise<number> {
    const existingMoodID = await getMoodIDByName(db, name);

    if (existingMoodID) {
        return existingMoodID;
    }

    return await createMood(db, name);
}

export async function getMoodLog(db: Database, id: number) {
    return db.getFirstAsync(
        'SELECT moodlog.*, mood.name FROM moodlog JOIN mood ON moodlog.moodId = mood.id WHERE moodlog.id = ?',
        [id]
    );
}

export async function getAllMoodLogs(db: Database) {
    return db.getAllAsync(
        'SELECT moodlog.*, mood.name FROM moodlog JOIN mood ON moodlog.moodId = mood.id ORDER BY moodlog.createdAt DESC'
    );
}

export async function getMoodLogsByDateRange(
    db: Database,
    startTime: number,
    endTime: number
) {
    return db.getAllAsync(
        'SELECT moodlog.*, mood.name FROM moodlog JOIN mood ON moodlog.moodId = mood.id WHERE moodlog.createdAt BETWEEN ? AND ? ORDER BY moodlog.createdAt DESC',
        [startTime, endTime]
    );
}

export async function updateMoodLog(
    db: Database,
    id: number,
    moodId: number
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE moodlog SET moodId = ? WHERE id = ?',
        [moodId, id]
    );
    return result.changes;
}

export async function deleteMoodLog(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM moodlog WHERE id = ?', [id]);
    return result.changes;
}

export async function deleteAllMoods(db: Database) {
    await db.runAsync('DELETE FROM mood');
}

export async function deleteAllMoodLogs(db: Database) {
    await db.runAsync('DELETE FROM moodlog');
}