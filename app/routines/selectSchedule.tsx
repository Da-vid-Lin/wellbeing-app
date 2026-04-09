import { useFocusEffect } from '@react-navigation/native';
import { Stack, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { setSchedule, useRoutineForm } from '../../context/RoutineFormContext';
import { createSchedule, deleteSchedule, getAllSchedules } from '../../services/ScheduleService';

type RoutineRow = {
    id: number;
    name: string;
};

type ScheduleRow = {
    id: number;
    name: string;
    marked: number;
    createdAt: number;
    routines?: RoutineRow[];
};

export default function SelectScheduleScreen() {
    const db = useSQLiteContext();
    const router = useRouter();
    const { dispatch } = useRoutineForm();

    const [schedules, setSchedules] = useState<ScheduleRow[]>([]);
    const [newScheduleName, setNewScheduleName] = useState('');

    // Loads again everytime db is updated or page comes back into focus, fetches all data from db
    useFocusEffect(
        useCallback(() => {
            async function loadSchedules() {
                const result = await getAllSchedules(db) as ScheduleRow[];
                // Gets all routines within each schedule too
                const withRoutines = await Promise.all(
                    result.map(async (schedule) => {
                        const routines = await db.getAllAsync(
                            'SELECT id, name FROM routine WHERE scheduleId = ?',
                            [schedule.id]
                        ) as RoutineRow[];
                        return { ...schedule, routines };
                    })
                );
                setSchedules(withRoutines);
            }
            loadSchedules();
        }, [db])
    );

    // Saves the selected schedule in global context and goes back to create page
    function handleSelect(schedule: ScheduleRow) {
        setSchedule(dispatch, schedule.id, schedule.name);
        router.back();
    }

    // Makes sure new schedule name isn't blank and then creates schedule in db
    async function handleCreate() {
        if (!newScheduleName.trim()) {
            Alert.alert('Validation', 'Please enter a schedule name.');
            return;
        }
        const newId = await createSchedule(db, newScheduleName.trim());
        setSchedule(dispatch, newId, newScheduleName.trim());
        router.back();
    }

    // Deletes the entire schedule when button is clicked
    async function handleDelete(scheduleId: number) {
        await deleteSchedule(db, scheduleId);
        const result = await getAllSchedules(db) as ScheduleRow[];
        const withRoutines = await Promise.all(
            result.map(async (schedule) => {
                const routines = await db.getAllAsync(
                    'SELECT id, name FROM routine WHERE scheduleId = ?',
                    [schedule.id]
                ) as RoutineRow[];
                return { ...schedule, routines };
            })
        );
        setSchedules(withRoutines);
    }

    function renderItem({ item }: { item: ScheduleRow }) {
        return (
            <View style={styles.scheduleCard}>
                <Pressable
                    style={({ pressed }) => [styles.scheduleBtn, pressed && styles.pressed]}
                    onPress={() => handleSelect(item)}
                >
                    <View style={styles.scheduleHeader}>
                        <Text style={styles.scheduleBtnText}>{item.name}</Text>
                        <Pressable
                            style={({ pressed }) => [styles.deleteBtn, pressed && styles.pressed]}
                            onPress={() => handleDelete(item.id)}
                        >
                            <Text style={styles.deleteBtnText}>✕</Text>
                        </Pressable>
                    </View>
                    {item.routines && item.routines.length > 0 && (
                        <View style={styles.routineList}>
                            {item.routines.map((routine) => (
                                <Text key={routine.id} style={styles.routineItem}>• {routine.name}</Text>
                            ))}
                        </View>
                    )}
                </Pressable>
            </View>
        );
    }

    return (
        <>
        <Stack.Screen options={{ title: 'Select Schedule' }} />
        <View  style={styles.container}>
            <Text style={styles.title}>Schedule</Text>

            {/* Choose Schedule Section */}
            <Text style={styles.sectionLabel}>Choose Schedule</Text>
            <FlatList
                style={styles.list}
                data={schedules}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={<Text style={styles.empty}>No schedules yet. Create one below.</Text>}
            />

            {/* New Schedule Section */}
            <Text style={styles.sectionLabel}>New Schedule</Text>
            <TextInput
                style={styles.input}
                value={newScheduleName}
                onChangeText={setNewScheduleName}
                placeholder="Name"
                placeholderTextColor="#9EB3C8"
            />

            {/* Submit Button */}
            <Pressable
                style={({ pressed }) => [styles.createBtn, pressed && styles.pressed]}
                onPress={handleCreate}
            >
                <Text style={styles.createBtnText}>Create Schedule</Text>
            </Pressable>
        </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4F8',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1B5E8B',
        marginBottom: 16,
    },
    sectionLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B8CAE',
        marginBottom: 8,
        marginTop: 12,
    },
    list: {
        flexGrow: 0,
        maxHeight: 500,
    },
    pressed: {
        opacity: 0.7,
    },

    // Schedule card
    scheduleCard: {
        marginBottom: 8,
    },
    scheduleBtn: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    scheduleHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    scheduleBtnText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
        flex: 1,
    },
    deleteBtn: {
        backgroundColor: '#C0392B',
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 10,
    },
    deleteBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    routineList: {
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.3)',
        paddingTop: 8,
        gap: 4,
    },
    routineItem: {
        fontSize: 13,
        color: '#FFFFFF',
    },

    // Input
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1A2B3C',
        borderWidth: 1,
        borderColor: '#D0DDE8',
        marginBottom: 10,
    },

    // Create button
    createBtn: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
    },
    createBtnText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
    empty: {
        textAlign: 'center',
        color: '#9EB3C8',
        marginTop: 12,
        fontSize: 14,
    },
});