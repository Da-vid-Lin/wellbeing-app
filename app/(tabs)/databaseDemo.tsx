import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getLevelData, initializeLevel, setLevel, setXp } from '../../services/LevelService';
import { createMoodLog, getAllMoodLogs, getMoodIDByNameCreateOtherwise } from '../../services/MoodService';

type MoodLogType = {
    id: number;
    moodId: number;
    name: string;
    createdAt: number;
};

type LevelDataType = {
    id: number;
    level: number;
    xp: number;
    createdAt: number;
};

export default function DatabaseDemo() {
    const db = useSQLiteContext();
    const [moods, setMoods] = useState<MoodLogType[]>([]);
    const [levelData, setLevelData] = useState<LevelDataType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [moodInput, setMoodInput] = useState<string>('');

    useEffect(() => {
        const initAndLoadData = async () => {
            try {


                // Initialize level singleton
                await initializeLevel(db);

                // Get all mood logs
                const allMoodLogs = await getAllMoodLogs(db) as MoodLogType[];
                setMoods(allMoodLogs);

                // Get level data
                const level = await getLevelData(db) as LevelDataType;
                setLevelData(level);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error occurred');
            } finally {
                setLoading(false);
            }
        };

        initAndLoadData();
    }, [db]);

    const handleAddMood = async () => {
        if (!moodInput.trim() || !db) {
            setError('Please enter a mood name');
            return;
        }

        try {
            // Get or create mood by name
            const moodId = await getMoodIDByNameCreateOtherwise(db, moodInput.trim());

            // Add a new mood log entry
            await createMoodLog(db, moodId);

            // Refresh mood logs
            const allMoodLogs = await getAllMoodLogs(db) as MoodLogType[];;
            setMoods(allMoodLogs);

            // Clear input
            setMoodInput('');
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add mood');
        }
    };

    const handleIncreaseLevel = async () => {
        if (!db || !levelData) return;

        try {
            const newLevel = levelData.level + 1;
            await setLevel(db, newLevel);

            // Refresh level data
            const updatedLevel = await getLevelData(db) as LevelDataType;
            setLevelData(updatedLevel);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to increase level');
        }
    };

    const handleIncreaseXp = async () => {
        if (!db || !levelData) return;

        try {
            const newXp = levelData.xp + 10;
            await setXp(db, newXp);

            // Refresh level data
            const updatedLevel = await getLevelData(db) as LevelDataType;
            setLevelData(updatedLevel);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to increase XP');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Database Demo</Text>

            {loading && (
                <View style={styles.container}>
                    <ActivityIndicator size="large" color="#0000ff" />
                </View>
            )}

            {error && (
                <View style={styles.container}>
                    <Text style={styles.errorText}>Error: {error}</Text>
                </View>
            )}

            {/* Level Section */}
            <View style={styles.levelSection}>
                <Text style={styles.subtitle}>Player Progress</Text>
                <View style={styles.levelCard}>
                    <View style={styles.levelRow}>
                        <Text style={styles.levelLabel}>Level:</Text>
                        <Text style={styles.levelValue}>{levelData?.level || 1}</Text>
                    </View>
                    <View style={styles.levelRow}>
                        <Text style={styles.levelLabel}>XP:</Text>
                        <Text style={styles.levelValue}>{levelData?.xp || 0}</Text>
                    </View>
                    <View style={styles.buttonRow}>
                        <TouchableOpacity style={styles.levelButton} onPress={handleIncreaseLevel}>
                            <Text style={styles.buttonText}>+1 Level</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.xpButton} onPress={handleIncreaseXp}>
                            <Text style={styles.buttonText}>+10 XP</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Input Section */}
            <View style={styles.inputSection}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter mood name (e.g., Happy, Sad, Anxious)"
                    value={moodInput}
                    onChangeText={setMoodInput}
                    placeholderTextColor="#999"
                />
                <TouchableOpacity style={styles.addButton} onPress={handleAddMood}>
                    <Text style={styles.addButtonText}>Add Mood</Text>
                </TouchableOpacity>
            </View>

            {/* Mood Logs Section */}
            <Text style={styles.subtitle}>All Mood Logs ({moods.length})</Text>

            {moods.length === 0 ? (
                <Text style={styles.emptyText}>No moods found</Text>
            ) : (
                moods.map((mood) => (
                    <View key={mood.id} style={styles.moodCard}>
                        <Text style={styles.moodText}>{mood.name}</Text>
                        <Text style={styles.dateText}>
                            {new Date(mood.createdAt).toLocaleString()}
                        </Text>
                    </View>
                ))
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
        color: '#555',
    },
    levelSection: {
        marginBottom: 24,
    },
    levelCard: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#FFD700',
    },
    levelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    levelLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    levelValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFD700',
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 12,
    },
    levelButton: {
        flex: 1,
        backgroundColor: '#4CAF50',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    xpButton: {
        flex: 1,
        backgroundColor: '#2196F3',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    inputSection: {
        marginBottom: 16,
        gap: 8,
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    addButton: {
        backgroundColor: '#007AFF',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    moodCard: {
        backgroundColor: '#fff',
        padding: 12,
        marginBottom: 8,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#007AFF',
    },
    moodText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    dateText: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
    },
    emptyText: {
        fontSize: 14,
        color: '#999',
        fontStyle: 'italic',
    },
    errorText: {
        fontSize: 14,
        color: '#d32f2f',
    },
});
