// ============================================================================
// TASK CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';
type Database = SQLite.SQLiteDatabase;

export async function createTask(
    db: Database,
    name: string,
    description?: string,
    marked: boolean = false
): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO task (name, description, completionDate, marked, createdAt) VALUES (?, ?, ?, ?, ?)',
        [name, description || null, null, marked ? 1 : 0, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getTask(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM task WHERE id = ?', [id]);
}

export async function getAllTasks(db: Database) {
    return db.getAllAsync('SELECT * FROM task ORDER BY createdAt DESC');
}

export async function getTasksByCompletion(db: Database, marked: boolean) {
    return db.getAllAsync(
        'SELECT * FROM task WHERE marked = ? ORDER BY createdAt DESC',
        [marked ? 1 : 0]
    );
}

export async function updateTask(
    db: Database,
    id: number,
    name: string,
    description?: string,
    completionDate?: number,
    marked?: boolean
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE task SET name = ?, description = ?, completionDate = ?, marked = COALESCE(?, marked) WHERE id = ?',
        [
            name,
            description || null,
            completionDate || null,
            marked !== undefined ? (marked ? 1 : 0) : null,
            id,
        ]
    );
    return result.changes;
}

export async function markTask(
    db: Database,
    id: number,
    marked: boolean,
    completionDate: number
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE task SET marked = ?, completionDate = ? WHERE id = ?',
        [marked ? 1 : 0, completionDate, id]
    );
    return result.changes;
}

export async function deleteTask(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM task WHERE id = ?', [id]);
    return result.changes;
}
