import React, { useCallback, useEffect, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import * as SQLite from 'expo-sqlite';

import {
    getAllTasks,
    getTask,
    markTask,
    searchTasks,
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
    const [error, setError] = useState<string | null>(null);

    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'incompleted'> ('all');
    const [lookupTask, setLookupTask] = useState<TaskRow | null>(null);

    const loadTasks = useCallback(
        async (database: SQLite.SQLiteDatabase, keyword = searchText, status = statusFilter) => {
            const filteredTasks = (await searchTasks(database, keyword, status)) as TaskRow[];
            setTasks(filteredTasks);
        },
        [searchText, statusFilter]
    );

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
        router.push({
            pathname: '/(tabs)/Tasks/createTasks',
        });
    };

    const handleToggleMarked = async (task: TaskRow) => {
        if (!db) {
            return;
        }

        try {
            const completionDate = !Boolean(task.marked) ? Number(new Date()) : 0;

            await markTask(db, task.id ,!Boolean(task.marked), completionDate);
            await loadTasks(db);
            if (lookupTask?.id === task.id) {
                const refreshedTask = (await getTask(db, task.id)) as TaskRow | null;
                setLookupTask(refreshedTask);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update task');
        }
    };

    const handleEditTask = (task: TaskRow) => {
        router.push({
            pathname: '/(tabs)/Tasks/editTasks',
            params: { id: String(task.id) },
        });
    };

    const handleSearchTask = async (value: string) => {
        setSearchText(value);

        if (!db) {
            return;
        }

        try {
            await loadTasks(db, value, statusFilter);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to search tasks');
        }
    };

    const handleStatusFilterChange = async (value: 'all' | 'completed' | 'incompleted') => {
        setStatusFilter(value);

        if (!db) {
            return;
        }

        try {
            await loadTasks(db, searchText, value);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to filter tasks');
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
            <Text style={styles.subtitle}>Read and look up tasks from `TaskService`.</Text>

            {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}

            <View style={styles.card}>
                {/* Create Task Button */}
                <Pressable style={[styles.button, styles.primaryButton]} onPress={handleAddTask}>
                    <Text style={styles.buttonText}>+ New Task</Text>
                </Pressable>
            </View>

            <View style={styles.card}>
                {/* Search tasks */}
                <Text style={styles.cardTitle}>Search Tasks</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Search tasks"
                    value={searchText}
                    onChangeText={handleSearchTask}
                />
                <View style={styles.rowButtons}>
                    <TouchableOpacity
                        style={[
                            styles.smallButton,
                            statusFilter === 'all' ? styles.primaryButton : styles.secondaryButton,
                        ]}
                        onPress={() => handleStatusFilterChange('all')}>
                        <Text style={styles.buttonText}>All</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.smallButton,
                            statusFilter === 'completed' ? styles.primaryButton : styles.secondaryButton,
                        ]}
                        onPress={() => handleStatusFilterChange('completed')}>
                        <Text style={styles.buttonText}>Completed</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.smallButton,
                            statusFilter === 'incompleted' ? styles.primaryButton : styles.secondaryButton,
                        ]}
                        onPress={() => handleStatusFilterChange('incompleted')}>
                        <Text style={styles.buttonText}>Incomplete</Text>
                    </TouchableOpacity>
                </View>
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
                                    Completed: {task.completionDate ? new Date(task.completionDate).toLocaleString() : 'Incomplete'}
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
                                    style={[styles.smallButton, styles.secondaryButton]}
                                    onPress={() => handleEditTask(task)}>
                                    <Text style={styles.buttonText}>Edit</Text>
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
    addButton: {
        backgroundColor: '#0fb40f',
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
    pressed: {
        opacity: 0.7,
    },
});
