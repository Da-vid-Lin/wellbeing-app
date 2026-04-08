// ============================================================================
// JOURNAL CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

export async function createJournal(
    db: Database,
    title: string,
    content: string,
    password?: string
): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO journal (title, content, password, createdAt) VALUES (?, ?, ?, ?)',
        [title, content, password || null, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getJournal(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM journal WHERE id = ?', [id]);
}

export async function getAllJournals(db: Database) {
    return db.getAllAsync('SELECT * FROM journal ORDER BY createdAt DESC');
}

export async function updateJournal(
    db: Database,
    id: number,
    title: string,
    content: string,
    password?: string
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE journal SET title = ?, content = ?, password = ? WHERE id = ?',
        [title, content, password || null, id]
    );
    return result.changes;
}

export async function deleteJournal(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM journal WHERE id = ?', [id]);
    return result.changes;
}
