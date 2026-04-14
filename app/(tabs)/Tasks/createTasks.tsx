import React, { useCallback, useEffect, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import * as SQLite from 'expo-sqlite';

import {
    createTask,
    deleteTask,
    getAllTasks,
    getTask,
    markTask,
} from '../../../services/TaskService';
import { initializeDatabase } from '../../../services/createDatabase';

type TaskRow = {
    id: number;
    name: string;
    description: string | null;
    completionDate: number | null;
    marked: number;
    createdAt: number;
};

export default function TasksScreen() {
    const router = useRouter();
    const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
    const [tasks, setTasks] = useState<TaskRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [taskName, setTaskName] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [lookupTask, setLookupTask] = useState<TaskRow | null>(null);

    const loadTasks = async (database: SQLite.SQLiteDatabase) => {
        const allTasks = (await getAllTasks(database)) as TaskRow[];
        setTasks(allTasks);
    };

    useEffect(() => {
        const init = async () => {
            try {
                const database = await initializeDatabase();
                setDb(database);
                await loadTasks(database);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load task maker');
            } finally {
                setLoading(false);
            }
        };

        init();
    }, []);

    useFocusEffect(
        useCallback(() => {
            if (!db) {
                return;
            }

            loadTasks(db);

            if (lookupTask?.id) {
                getTask(db, lookupTask.id).then((task) => {
                    setLookupTask((task as TaskRow | null) ?? null);
                });
            }
        }, [db, lookupTask?.id])
    );

    const handleAddTask = async () => {
        if (!db) {
            return;
        }

        if (!taskName.trim()) {
            Alert.alert('Task name required', 'Enter a task name before saving.');
            return;
        }

        try {
            setSaving(true);
            await createTask(
                db,
                taskName.trim(),
                taskDescription.trim() || undefined,
                false
            );
            setTaskName('');
            setTaskDescription('');
            setError(null);
            await loadTasks(db);
            router.push({
                pathname: '/(tabs)/tasks',
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create task');
        } finally {
            setSaving(false);
        }
    };

    const handleExitTask = async () => {
        router.push({
            pathname: '/(tabs)/tasks',
        });
    }

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#222" />
                <Text style={styles.helperText}>Loading task maker...</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Task Backend Test</Text>
            <Text style={styles.subtitle}>Create tasks from `TaskService`.</Text>

            {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Create Task</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Task name"
                    value={taskName}
                    onChangeText={setTaskName}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Description"
                    value={taskDescription}
                    onChangeText={setTaskDescription}
                />
                <View style={styles.rowButtons}>
                    <TouchableOpacity
                        style={[styles.button, styles.primaryButton]}
                        onPress={handleExitTask}
                        disabled={saving}>
                        <Text style={styles.buttonText}>{saving ? 'Cancelling...' : 'Cancel'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.button, styles.primaryButton]}
                        onPress={handleAddTask}
                        disabled={saving}>
                        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Add Task'}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f1ea',
    },
    content: {
        padding: 16,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#f4f1ea',
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 15,
        color: '#4b5563',
        marginBottom: 16,
    },
    card: {
        backgroundColor: '#fffdf8',
        borderRadius: 14,
        padding: 16,
        borderWidth: 1,
        borderColor: '#ddd6c7',
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1f2937',
        marginBottom: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#c7c2b8',
        backgroundColor: '#ffffff',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
    },
    button: {
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
    },
    smallButton: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginRight: 10,
    },
    primaryButton: {
        backgroundColor: '#1f6f78',
    },
    secondaryButton: {
        backgroundColor: '#355070',
    },
    dangerButton: {
        backgroundColor: '#a63d40',
    },
    buttonText: {
        color: '#ffffff',
        fontWeight: '700',
    },
    errorText: {
        color: '#a63d40',
        fontWeight: '600',
        marginBottom: 16,
    },
    helperText: {
        color: '#6b7280',
        fontSize: 13,
    },
    lookupBox: {
        marginTop: 12,
        padding: 12,
        borderRadius: 10,
        backgroundColor: '#f7f4ed',
    },
    lookupTitle: {
        fontWeight: '700',
        marginBottom: 6,
        color: '#1f2937',
    },
    taskRow: {
        borderTopWidth: 1,
        borderTopColor: '#ece7db',
        paddingTop: 12,
        marginTop: 12,
    },
    taskTextBlock: {
        marginBottom: 12,
    },
    taskName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    rowButtons: {
        flexDirection: 'column',
    },
});
