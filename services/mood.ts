// ============================================================================
// MOOD LOG CRUD
// ============================================================================

export async function createMoodLog(db: Database, mood: string): Promise<number> {
    const result = await db.runAsync(
        'INSERT INTO moodlog (mood, createdAt) VALUES (?, ?)',
        [mood, Date.now()]
    );
    return result.lastInsertRowId;
}

export async function getMoodLog(db: Database, id: number) {
    return db.getFirstAsync('SELECT * FROM moodlog WHERE id = ?', [id]);
}

export async function getAllMoodLogs(db: Database) {
    return db.getAllAsync('SELECT * FROM moodlog ORDER BY createdAt DESC');
}

export async function getMoodLogsByDateRange(
    db: Database,
    startTime: number,
    endTime: number
) {
    return db.getAllAsync(
        'SELECT * FROM moodlog WHERE createdAt BETWEEN ? AND ? ORDER BY createdAt DESC',
        [startTime, endTime]
    );
}

export async function updateMoodLog(
    db: Database,
    id: number,
    mood: string
): Promise<number> {
    const result = await db.runAsync(
        'UPDATE moodlog SET mood = ? WHERE id = ?',
        [mood, id]
    );
    return result.changes;
}

export async function deleteMoodLog(db: Database, id: number): Promise<number> {
    const result = await db.runAsync('DELETE FROM moodlog WHERE id = ?', [id]);
    return result.changes;
}

