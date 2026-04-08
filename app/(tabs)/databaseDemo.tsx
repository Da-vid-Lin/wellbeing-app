import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getLevelData, initializeLevel, setLevel, setXp } from '../../services/LevelService';
import { createMoodLog, getAllMoodLogs, getMoodIDByNameCreateOtherwise, getAllMoods } from '../../services/MoodService';

type MoodType = {
    id: number;
    name: string;
    createdAt: number;
};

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
    const [moods, setMoods] = useState<MoodType[]>([]);
    const [moodLogs, setMoodLogs] = useState<MoodLogType[]>([]);
    const [levelData, setLevelData] = useState<LevelDataType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [moodInput, setMoodInput] = useState<string>('');

    useEffect(() => {
        const initAndLoadData = async () => {
            try {
                await initializeLevel(db);
                const allMoods = await getAllMoods(db) as MoodType[];
                setMoods(allMoods);
                const allMoodLogs = await getAllMoodLogs(db) as MoodLogType[];
                setMoodLogs(allMoodLogs);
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
            Alert.alert('Please enter a mood name');
            return;
        }

        try {
            const moodId = await getMoodIDByNameCreateOtherwise(db, moodInput.trim()).id;
            await createMoodLog(db, moodId);
            const allMoods = await getAllMoods(db) as MoodType[];
            setMoods(allMoods);
            const allMoodLogs = await getAllMoodLogs(db) as MoodLogType[];
            setMoodLogs(allMoodLogs);
            setMoodInput('');
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add mood');
        }
    };

    const handleIncreaseLevel = async () => {
        if (!db || !levelData) return;
        try {
            await setLevel(db, levelData.level + 1);
            const updatedLevel = await getLevelData(db) as LevelDataType;
            setLevelData(updatedLevel);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to increase level');
        }
    };

    const handleIncreaseXp = async () => {
        if (!db || !levelData) return;
        try {
            await setXp(db, levelData.xp + 10);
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
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" />
                </View>
            )}

            {error && (
                <Text style={styles.errorText}>Error: {error}</Text>
            )}

            {/* Level Section */}
            <View style={styles.section}>
                <Text style={styles.subtitle}>Player Progress</Text>
                <View style={styles.card}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Level:</Text>
                        <Text style={styles.value}>{levelData?.level || 1}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>XP:</Text>
                        <Text style={styles.value}>{levelData?.xp || 0}</Text>
                    </View>
                    <View style={styles.buttonGroup}>
                        <TouchableOpacity style={[styles.button, styles.buttonPrimary]} onPress={handleIncreaseLevel}>
                            <Text style={styles.buttonText}>+1 Level</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={handleIncreaseXp}>
                            <Text style={styles.buttonText}>+10 XP</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Input Section */}
            <View style={styles.section}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter mood name (e.g., Happy, Sad, Anxious)"
                    value={moodInput}
                    onChangeText={setMoodInput}
                    placeholderTextColor="#999"
                />
                <TouchableOpacity style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]} onPress={handleAddMood}>
                    <Text style={styles.buttonText}>Add Mood</Text>
                </TouchableOpacity>
            </View>

            {/* Moods Section */}
            <View style={styles.section}>
                <Text style={styles.subtitle}>Mood Categories ({moods.length})</Text>

                {moods.length === 0 ? (
                    <Text style={styles.emptyText}>No moods found</Text>
                ) : (
                    moods.map((mood) => (
                        <View key={mood.id} style={styles.card}>
                            <Text style={styles.label}>{mood.name}</Text>
                            <Text style={styles.secondaryText}>
                                Created: {new Date(mood.createdAt).toLocaleString()}
                            </Text>
                        </View>
                    ))
                )}
            </View>

            {/* Mood Logs Section */}
            <View style={styles.section}>
                <Text style={styles.subtitle}>Mood Logs ({moodLogs.length})</Text>

                {moodLogs.length === 0 ? (
                    <Text style={styles.emptyText}>No mood logs found</Text>
                ) : (
                    moodLogs.map((log) => (
                        <View key={log.id} style={styles.card}>
                            <Text style={styles.label}>{log.name}</Text>
                            <Text style={styles.secondaryText}>
                                Logged: {new Date(log.createdAt).toLocaleString()}
                            </Text>
                        </View>
                    ))
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    section: {
        marginBottom: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
    },
    value: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    secondaryText: {
        fontSize: 12,
        marginTop: 4,
        opacity: 0.6,
    },
    emptyText: {
        fontSize: 14,
        fontStyle: 'italic',
        opacity: 0.6,
    },
    errorText: {
        fontSize: 14,
        marginBottom: 12,
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        marginBottom: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#000',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    buttonGroup: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 12,
    },
    button: {
        flex: 1,
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonPrimary: {
        backgroundColor: '#000',
    },
    buttonSecondary: {
        backgroundColor: '#333',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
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
});
