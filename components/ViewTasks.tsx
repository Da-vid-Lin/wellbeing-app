import { useFocusEffect, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useState } from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import AddButton from './AddButton';

import {
    getTask,
    markTask,
    searchTasks
} from '../services/TaskService';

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
    const [error, setError] = useState<string | null>(null);

    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'incompleted'> ('all');
    const [lookupTask, setLookupTask] = useState<TaskRow | null>(null);

    const loadTasks = useCallback(
        async (database=db, keyword = searchText, status = statusFilter) => {
            const filteredTasks = (await searchTasks(database, keyword, status)) as TaskRow[];
            setTasks(filteredTasks);
        },
        [db, searchText, statusFilter]
    );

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
        }, [db, lookupTask?.id, loadTasks])
    );

    const handleToggleMarked = async (task: TaskRow) => {
        if (!db) {
            return;
        }

        try {
            const completionDate = !Boolean(task.marked) ? Number(new Date()) : 0;

            await markTask(db, task.id ,!Boolean(task.marked), completionDate);
            await loadTasks();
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
            pathname: '/tasks/editTasks',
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

    return (
        <>
        <View style={styles.container}>
            <View style={styles.section}>
                {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}
                <Text style={styles.cardTitle}>Search Tasks</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Search tasks"
                    value={searchText}
                    onChangeText={handleSearchTask}
                />
                <View style={styles.rowButtons}>
                    {(['all', 'completed', 'incompleted'] as const).map((filter) => (
                        <Pressable
                            key={filter}
                            style={({ pressed }) => [
                                styles.smallButton,
                                statusFilter === filter ? styles.primaryButton : styles.secondaryButton,
                                pressed && styles.pressed,
                            ]}
                            onPress={() => handleStatusFilterChange(filter)}>
                            <Text style={styles.buttonText}>
                                {filter === 'all' ? 'All' : filter === 'completed' ? 'Completed' : 'Incomplete'}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </View>
            <ScrollView persistentScrollbar style={styles.section} contentContainerStyle={{paddingBottom:20}}>
                <Text style={styles.cardTitle}>All Tasks ({tasks.length})</Text>
                {tasks.length === 0 ? (
                    <Text style={styles.helperText}>No tasks yet.</Text>
                ) : (
                    tasks.map((task) => (
                        <View key={task.id} style={styles.taskRow}>
                            <View style={styles.taskTextBlock}>
                                <Text style={styles.taskName}>{task.name}</Text>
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
                                <Pressable
                                    style={({ pressed }) => [
                                        styles.smallButton,
                                        styles.secondaryButton,
                                        styles.checkButton,
                                        pressed && styles.pressed,
                                        Boolean(task.marked) && styles.completeBtnDone
                                    ]}
                                    onPress={() => handleToggleMarked(task)}>
                                    <Text style={styles.buttonText}>
                                        {task.marked ? (<FontAwesome6 name="check" size="18" />) : (<FontAwesome6 name="list-check" size="18" />)}
                                    </Text>
                                </Pressable>
                                <Pressable
                                    style={({ pressed }) => [
                                        styles.smallButton,
                                        styles.secondaryButton,
                                        styles.editButton,
                                        pressed && styles.pressed,
                                    ]}
                                    onPress={() => handleEditTask(task)}>
                                    <Text style={styles.buttonText}>Edit</Text>
                                </Pressable>
                            </View>
                        </View>
                    ))
                )}
            </ScrollView>

                <AddButton label="+ New Task" route="/tasks/createTasks" />

        </View>
        
        
        </>
    
);
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        marginBottom: 16,
    },
    section: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    cardTitle: {
        fontSize: 21,
        fontWeight: '700',
        color: '#1B5E8B',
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
    smallButton: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 10,
        alignItems: 'center',
        flexGrow:1,
    },
    checkButton:{
        flexGrow:0,
    },
    editButton:{
        flexGrow:1,
    },
    primaryButton: {
        backgroundColor: '#3f9ea8',
    },
    secondaryButton: {
        backgroundColor: '#1B5E8B',
    },
    buttonText: {
        color: '#ffffff',
        fontWeight: '700',
        fontSize: 15,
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
        gap:5,
        alignItems:'center'
    },
    pressed: {
        opacity: 0.7,
    },
    completeBtnDone: {
        backgroundColor: '#2E7D32',
    },
});
