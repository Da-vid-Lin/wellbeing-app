import React, { useEffect, useState } from 'react';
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
    updateTask,
    getAllTasks,
    getTask,
    markTask,
} from '../../services/TaskService';
import { initializeDatabase } from '../../services/createDatabase';

type TaskRow = {
    id: number;
    name: string;
    description: string | null;
    completionDate: number | null;
    marked: number;
    createdAt: number;
};

export default function TasksScreen() {
    const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
    const [tasks, setTasks] = useState<TaskRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [taskName, setTaskName] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [completionDateInput, setCompletionDateInput] = useState('');
    const [lookupId, setLookupId] = useState('');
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
                setError(err instanceof Error ? err.message : 'Failed to load tasks');
            } finally {
                setLoading(false);
            }
        };

        init();
    }, []);

    const handleAddTask = async () => {
        if (!db) {
            return;
        }

        if (!taskName.trim()) {
            Alert.alert('Task name required', 'Enter a task name before saving.');
            return;
        }

        const parsedCompletionDate = completionDateInput.trim()
            ? Number(completionDateInput)
            : undefined;

        if (
            completionDateInput.trim() &&
            (Number.isNaN(parsedCompletionDate) || parsedCompletionDate === undefined)
        ) {
            Alert.alert('Invalid completion date', 'Use a numeric timestamp or leave it blank.');
            return;
        }

        try {
            setSaving(true);
            await createTask(
                db,
                taskName.trim(),
                taskDescription.trim() || undefined,
                parsedCompletionDate,
                false
            );
            setTaskName('');
            setTaskDescription('');
            setCompletionDateInput('');
            setError(null);
            await loadTasks(db);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create task');
        } finally {
            setSaving(false);
        }
    };

    const handleToggleMarked = async (task: TaskRow) => {
        if (!db) {
            return;
        }

        try {
            await markTask(db, task.id, !Boolean(task.marked));
            await loadTasks(db);
            if (lookupTask?.id === task.id) {
                const refreshedTask = (await getTask(db, task.id)) as TaskRow | null;
                setLookupTask(refreshedTask);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update task');
        }
    };

    const handleEditTask = async (task: TaskRow, name: string, description: string, completionDate: number) => {
        if (!db) {
            return;
        }

        try {
            await updateTask(db, task.id, name, description, completionDate);
            await loadTasks(db);
            if (lookupTask?.id === task.id) {
                const refreshedTask = (await getTask(db, task.id)) as TaskRow | null;
                setLookupTask(refreshedTask);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update task');
        }
    };

    const handleDeleteTask = async (id: number) => {
        if (!db) {
            return;
        }

        try {
            await deleteTask(db, id);
            await loadTasks(db);
            if (lookupTask?.id === id) {
                setLookupTask(null);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete task');
        }
    };

    const handleLookupTask = async () => {
        if (!db) {
            return;
        }

        const id = Number(lookupId);
        if (!lookupId.trim() || Number.isNaN(id)) {
            Alert.alert('Invalid task id', 'Enter a numeric task id to fetch a single task.');
            return;
        }

        try {
            const task = (await getTask(db, id)) as TaskRow | null;
            setLookupTask(task);
            if (!task) {
                Alert.alert('Task not found', `No task exists with id ${id}.`);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch task');
        }
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#222" />
                <Text style={styles.helperText}>Loading task database...</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Task Backend Test</Text>
            <Text style={styles.subtitle}>Create, read, toggle, and delete tasks from `TaskService`.</Text>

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
                <TextInput
                    style={styles.input}
                    placeholder="Completion timestamp (optional)"
                    value={completionDateInput}
                    onChangeText={setCompletionDateInput}
                    keyboardType="numeric"
                />
                <TouchableOpacity
                    style={[styles.button, styles.primaryButton]}
                    onPress={handleAddTask}
                    disabled={saving}>
                    <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Add Task'}</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Fetch One Task</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Task id"
                    value={lookupId}
                    onChangeText={setLookupId}
                    keyboardType="numeric"
                />
                <TouchableOpacity
                    style={[styles.button, styles.secondaryButton]}
                    onPress={handleLookupTask}>
                    <Text style={styles.buttonText}>Get Task By ID</Text>
                </TouchableOpacity>

                {lookupTask ? (
                    <View style={styles.lookupBox}>
                        <Text style={styles.lookupTitle}>Lookup Result</Text>
                        <Text>ID: {lookupTask.id}</Text>
                        <Text>Name: {lookupTask.name}</Text>
                        <Text>Description: {lookupTask.description || 'None'}</Text>
                        <Text>Marked: {lookupTask.marked ? 'Yes' : 'No'}</Text>
                    </View>
                ) : null}
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>All Tasks ({tasks.length})</Text>
                {tasks.length === 0 ? (
                    <Text style={styles.helperText}>No tasks yet.</Text>
                ) : (
                    tasks.map((task) => (
                        <View key={task.id} style={styles.taskRow}>
                            <View style={styles.taskTextBlock}>
                                <Text style={styles.taskName}>{task.name}</Text>
                                <Text style={styles.helperText}>
                                    ID {task.id} | {task.marked ? 'Done' : 'Open'}
                                </Text>
                                <Text style={styles.helperText}>
                                    {task.description || 'No description'}
                                </Text>
                                <Text style={styles.helperText}>
                                    Created: {new Date(task.createdAt).toLocaleString()}
                                </Text>
                            </View>
                            <View style={styles.rowButtons}>
                                <TouchableOpacity
                                    style={[styles.smallButton, styles.secondaryButton]}
                                    onPress={() => handleToggleMarked(task)}>
                                    <Text style={styles.buttonText}>
                                        {task.marked ? 'Unmark' : 'Mark'}
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.smallButton, styles.dangerButton]}
                                    onPress={() => handleEditTask(task.id)}>
                                    <Text style={styles.buttonText}>Edit</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.smallButton, styles.dangerButton]}
                                    onPress={() => handleDeleteTask(task.id)}>
                                    <Text style={styles.buttonText}>Delete</Text>
                                </TouchableOpacity>
                            </View>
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
        flexDirection: 'row',
    },
});
