import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as SQLite from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { getTask, updateTask, deleteTask, getAllTasks } from '../../../services/TaskService';
import { initializeDatabase } from '../../../services/createDatabase';
import { formatDateTime, timestampToDate } from '../../../utils/formatTime';

type TaskRow = {
    id: number;
    name: string;
    description: string | null;
    completionDate: number | null;
    marked: number;
    createdAt: number;
};

export default function EditTaskScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [tasks, setTasks] = useState<TaskRow[]>([]);
    const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
    const [error, setError] = useState<string | null>(null);
    

    const [taskName, setTaskName] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [taskCompletionDateInput, setCompletionDateInput] = useState(0);
    const [lookupTask, setLookupTask] = useState<TaskRow | null>(null);



    const loadTasks = async (database: SQLite.SQLiteDatabase) => {
        const allTasks = (await getAllTasks(database)) as TaskRow[];
        setTasks(allTasks);
    };

    function handleCompletionDateChange(value: string) {
        if (value.trim() === '') {
            setCompletionDateInput(0);
            return;
        }

        const parsedValue = Number(value);
        if (!Number.isNaN(parsedValue)) {
            setCompletionDateInput(parsedValue);
        }
    }

    // Open and update task when db loads in
    useEffect(() => {
        async function load() {
            const database = await initializeDatabase();
            setDb(database);

            const task = await getTask(database, Number(id)) as TaskRow | null;
            if (!task) return;

            setTaskName(task.name);
            setTaskDescription(task.description || '');
            setCompletionDateInput(task.completionDate ?? 0);
        }
        load();
    }, [id]);

    // Validation checks before updating new task edits
    async function handleSave() {
        if (!db) {
            Alert.alert('Database', 'Database is still loading. Please try again.');
            return;
        }

        if (taskName.trim() === "") {
            Alert.alert('Validation', 'Please enter a task name.');
            return;
        }

        await updateTask(
            db,
            Number(id),
            taskName.trim(),
            taskDescription.toString(),
            taskCompletionDateInput === 0 ? undefined : taskCompletionDateInput
        );
        router.push({
            pathname: '/(tabs)/tasks',
        });
    }

    const handleDelete = () => {
        if (!db) {
            Alert.alert('Database', 'Database is still loading. Please try again.');
            return;
        }

        Alert.alert('Warning!', 'Are you sure you want to delete this task?', [
            {
                text: 'Yes',
                onPress: async () => {
                    try {
                        await deleteTask(db, Number(id));
                        await loadTasks(db);
                        if (lookupTask?.id === Number(id)) {
                            setLookupTask(null);
                        }
                        router.push({
                            pathname: '/(tabs)/tasks',
                        });
                    } catch (err) {
                        setError(err instanceof Error ? err.message : 'Failed to delete task');
                    }
                },
            },
            {
                text: 'No',
                style: 'cancel',
            },
        ]);
    };

    const handleCancel = () => {
        router.push({
            pathname: '/(tabs)/tasks',
        });
    }

    // Allows user to select new completion date for storage
    function openCompletionDatePicker() {
        const initialCompletionDate = taskCompletionDateInput === 0 ? new Date() : timestampToDate(taskCompletionDateInput);

        DateTimePickerAndroid.open({
            value: initialCompletionDate,
            mode: 'date',
            onChange: (event, date) => {
                if (event.type === 'set' && date) {
                    DateTimePickerAndroid.open({
                        value: date,
                        mode: 'time',
                        is24Hour: true,
                        onChange: (timeEvent, completionDate) => {
                            if (timeEvent.type === 'set' && completionDate) {
                                setCompletionDateInput(completionDate.getTime());
                            }
                        },
                    });
                }
            },
        });
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Edit Task</Text>

            {/* Name Section */}
            <Text style={styles.label}>Name</Text>
            <TextInput
                style={styles.input}
                value={taskName}
                onChangeText={setTaskName}
                placeholder="Task name"
                placeholderTextColor="#9EB3C8"
            />

            {/* Desc Section */}
            <Text style={styles.label}>Description</Text>
            <TextInput
                style={[styles.input, styles.inputMultiline]}
                value={taskDescription}
                onChangeText={setTaskDescription}
                placeholder="Description (optional)"
                placeholderTextColor="#9EB3C8"
                multiline
            />

            {/* Start Time Section */}
            <Text style={styles.label}>Completion Date</Text>
            <Pressable 
                style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]} 
                onPress={openCompletionDatePicker}
                // placeholder="Completion Date (optional)"
            >
                <Text style={styles.timePickerText}>{formatDateTime(taskCompletionDateInput)}</Text>
            </Pressable> 

            {/* <TextInput
                style={[styles.input, styles.inputMultiline]}
                value={taskCompletionDateInput === 0 ? '' : String(taskCompletionDateInput)}
                onChangeText={handleCompletionDateChange}
                placeholder="Completion Date (optional)"
                placeholderTextColor="#9EB3C8"
                keyboardType="numeric"
                multiline
            /> */}

            {/* Cancel Button */}
            <Pressable style={({ pressed }) => [styles.exitBtn, pressed && styles.pressed]} onPress={handleCancel}>
                <Text style={styles.exitBtnText}>Cancel Changes</Text>
            </Pressable>

            {/* Submit Button */}
            <Pressable style={({ pressed }) => [styles.saveBtn, pressed && styles.pressed]} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
            </Pressable>

            {/* Delete Button */}
            <Pressable
                style={({ pressed, hovered }) => [
                    styles.deleteBtn,
                    hovered && styles.deleteBtnHover,
                    pressed && styles.pressed,
                ]}
                onPress={handleDelete}>
                {({ hovered }) => (
                    <Text style={[styles.deleteBtnText, hovered && styles.deleteBtnTextHover]}>
                        Delete Task
                    </Text>
                )}
            </Pressable> 

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4F8',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1B5E8B',
        marginBottom: 16,
    },

    // Schedule badge
    scheduleBadge: {
        backgroundColor: '#DFF0FF',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 6,
        alignSelf: 'flex-start',
        marginBottom: 16,
    },
    scheduleBadgeText: {
        color: '#1B5E8B',
        fontWeight: '600',
        fontSize: 13,
    },

    // Labels and inputs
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
    inputMultiline: {
        height: 80,
        textAlignVertical: 'top',
    },
    pressed: {
        opacity: 0.7,
    },

    // Time picker button
    timePicker: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#D0DDE8',
    },
    timePickerText: {
        fontSize: 15,
        color: '#1A2B3C',
    },

    // Interval row
    intervalRow: {
        flexDirection: 'row',
        gap: 10,
    },
    intervalField: {
        flex: 1,
        alignItems: 'center',
    },
    intervalInput: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1A2B3C',
        borderWidth: 1,
        borderColor: '#D0DDE8',
        width: '100%',
        textAlign: 'center',
    },
    intervalLabel: {
        fontSize: 12,
        color: '#6B8CAE',
        marginTop: 4,
    },

    // Buttons
    saveBtn: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 28,
    },
    saveBtnText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 16,
    },
    deleteBtn: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#C0392B',
        transitionDuration: '0.3s',
    },
    deleteBtnText: {
        color: '#C0392B',
        fontWeight: '700',
        fontSize: 16,
        transitionDuration: '0.3s',
    },
    deleteBtnHover: {
        backgroundColor: '#C0392B',
    }, 
    deleteBtnTextHover: {
        color: '#FFFFFF',
    },
    exitBtn: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 28,
    }, 
    exitBtnText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 16,
    },
});
