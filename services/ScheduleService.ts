// ============================================================================
// SCHEDULE CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';
type Database = SQLite.SQLiteDatabase;

export async function createSchedule(
    db: Database,
    name: string
): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO schedule (name, marked, createdAt) VALUES (?, ?, ?)',
        [name, 0, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getSchedule(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM schedule WHERE id = ?', [id]);
}

export async function getScheduleWithRoutines(db: Database, id: number) {
    const schedule = await db.getFirstAsync<Record<string, unknown>>(
        'SELECT * FROM schedule WHERE id = ?', [id]
    );
    const routines = await db.getAllAsync(
        'SELECT * FROM routine WHERE scheduleId = ?', [id]
    );
    return { ...schedule, routines };
}

export async function getAllSchedules(db: Database) {
    return db.getAllAsync('SELECT * FROM schedule ORDER BY createdAt DESC');
}

export async function updateSchedule(
    db: Database,
    id: number,
    name: string
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE schedule SET name = ? WHERE id = ?',
        [name, id]
    );
    return result.changes;
}

export async function markSchedule(
    db: Database,
    id: number,
    marked: boolean
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE schedule SET marked = ? WHERE id = ?',
        [marked ? 1 : 0, id]
    );
    return result.changes;
}

export async function deleteSchedule(db: Database, id: number): Promise<number> {
    await db.runAsync(
        'UPDATE routine SET scheduleId = NULL WHERE scheduleId = ?',
        [id]
    );
    const result = await db.runAsync(
        'DELETE FROM schedule WHERE id = ?',
        [id]
    );
    return result.changes;
}

export async function addRoutineToSchedule(
    db: Database,
    routineId: number,
    scheduleId: number
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE routine SET scheduleId = ? WHERE id = ?',
        [scheduleId, routineId]
    );
    return result.changes;
}

export async function removeRoutineFromSchedule(
    db: Database,
    routineId: number
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE routine SET scheduleId = NULL WHERE id = ?',
        [routineId]
    );
    return result.changes;
}