// ============================================================================
// ROUTINE CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';
type Database = SQLite.SQLiteDatabase;

export async function createRoutine(
    db: Database,
    name: string,
    start: string,
    end: string,
    interval: string,
    scheduleId: number,
    description?: string,
    marked: boolean = false,
): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO routine (name, description, start, end, interval, scheduleId, marked, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [name, description || null, start, end, interval, scheduleId, marked ? 1 : 0, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getRoutine(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM routine WHERE id = ?', [id]);
}

export async function getAllRoutines(db: Database) {
    return db.getAllAsync(`
        SELECT routine.*, schedule.name AS scheduleName
        FROM routine
        LEFT JOIN schedule ON routine.scheduleId = schedule.id
        ORDER BY routine.createdAt DESC
    `);
}

export async function updateRoutine(
    db: Database,
    id: number,
    name: string,
    start: string,
    end: string,
    interval: string,
    description?: string,
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE routine SET name = ?, description = ?, start = ?, end = ?, interval = ? WHERE id = ?',
        [name, description || null, start, end, interval, id]
    );
    return result.changes;
}

export async function markRoutine(
    db: Database,
    id: number,
    marked: boolean
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE routine SET marked = ? WHERE id = ?',
        [marked ? 1 : 0, id]
    );
    return result.changes;
}

export async function deleteRoutine(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM routine WHERE id = ?', [id]);
    return result.changes;
}


