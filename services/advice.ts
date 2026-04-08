// ============================================================================
// ADVICE CRUD
// ============================================================================

import * as SQLite from 'expo-sqlite';

type Database = SQLite.SQLiteDatabase;

export async function createAdvice(
    db: Database,
    title: string,
    description: string,
    link?: string,
    bookmarked = 0
): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO advice (title, description, link, bookmarked, createdAt) VALUES (?, ?, ?, ?, ?)',
        [title, description, link || null, bookmarked, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getAdvice(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM advice WHERE id = ?', [id]);
}

export async function getAllAdvice(db: Database) {
    return db.getAllAsync('SELECT * FROM advice ORDER BY createdAt DESC');
}

export async function updateAdvice(
    db: Database,
    id: number,
    title: string,
    description: string,
    link?: string,
    bookmarked = 0
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE advice SET title = ?, description = ?, link = ?, bookmarked = ? WHERE id = ?',
        [title, description, link || null, bookmarked, id]
    );
    return result.changes;
}

export async function deleteAdvice(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM advice WHERE id = ?', [id]);
    return result.changes;
}

export async function toggleBookmarkAdvice(db: Database, id: number, bookmarked: number): Promise<number> {
    const result = await db.runAsync('UPDATE advice SET bookmarked = ? WHERE id = ?', [bookmarked ? 1 : 0, id]);
    return result.changes;
}

export async function getBookmarkedAdvice(db: Database) {
    return db.getAllAsync('SELECT * FROM advice WHERE bookmarked = 1 ORDER BY createdAt DESC');
}

