import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useEffect, useState } from 'react';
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

import {
    createTask,
    getAllTasks,
    getTask
} from '../../services/TaskService';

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
    const db = useSQLiteContext();
    const [tasks, setTasks] = useState<TaskRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [taskName, setTaskName] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [lookupTask, setLookupTask] = useState<TaskRow | null>(null);

    const loadTasks = async () => {
        const allTasks = (await getAllTasks(db)) as TaskRow[];
        setTasks(allTasks);
    };

    useEffect(() => {
        const init = async () => {
            try {
                await loadTasks();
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

            loadTasks();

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
            await loadTasks();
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
        <>
        <Stack.Screen options={{title:"Create Task"}}/>
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>

            {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}

            <View style={styles.card}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Task name"
                    value={taskName}
                    onChangeText={setTaskName}
                />
                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Description"
                    value={taskDescription}
                    onChangeText={setTaskDescription}
                />
                <View style={styles.rowButtons}>
                    <TouchableOpacity
                        style={[styles.button, styles.primaryButton]}
                        onPress={handleAddTask}
                        disabled={saving}>
                        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Add Task'}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4F8',
    },
    content: {
        padding: 16,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    card: {
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1B5E8B',
        marginBottom: 12,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A2B3C',
        marginBottom: 6,
        marginTop: 12,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1A2B3C',
        borderWidth: 1,
        borderColor: '#D0DDE8',
    },
    button: {
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical:5,
    },
    primaryButton: {
        backgroundColor: '#1B5E8B',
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
    rowButtons: {
        flexDirection: 'column',
        marginVertical:10,
    },
});
