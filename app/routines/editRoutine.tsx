import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { resetSchedule, setSchedule, useRoutineForm } from '../../context/RoutineFormContext';
import { deleteRoutine, getRoutine, updateRoutine } from '../../services/RoutineService';
import { getSchedule } from '../../services/ScheduleService';
import { buildInterval, formatDateTime, parseInterval, timestampToDate } from '../../utils/formatTime';

type RoutineRow = {
    id: number;
    name: string;
    description: string | null;
    start: string;
    end: string;
    interval: string;
    marked: number;
    createdAt: number;
    scheduleId: number | null;
};

type ScheduleRow = {
    id: number;
    name: string;
};

export default function RoutineDetailScreen() {
    const { id } = useLocalSearchParams();
    const db = useSQLiteContext();
    const router = useRouter();
    const { state, dispatch } = useRoutineForm();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [start, setStart] = useState<number>(Date.now());
    const [end, setEnd] = useState<number>(Date.now());
    const [days, setDays] = useState('0');
    const [hours, setHours] = useState('0');
    const [mins, setMins] = useState('0');

    // Load routine and updates everytime db is updated
    useEffect(() => {
        async function load() {
            const routine = await getRoutine(db, Number(id)) as RoutineRow | null;
            if (!routine) return;

            setName(routine.name);
            setDescription(routine.description || '');
            setStart(Number(routine.start));
            setEnd(Number(routine.end));

            const parsed = parseInterval(routine.interval);
            setDays(parsed.days);
            setHours(parsed.hours);
            setMins(parsed.mins);

            // Load linked schedule into context if there is one
            if (routine.scheduleId) {
                const schedule = await getSchedule(db, routine.scheduleId) as ScheduleRow | null;
                if (schedule) setSchedule(dispatch, schedule.id, schedule.name);
            } else {
                resetSchedule(dispatch);
            }
        }
        load();
    }, [db, id, dispatch]);

    // Allows user to select start date then time which is stored as a unix time stamp
    function openStartPicker() {
        DateTimePickerAndroid.open({
            value: timestampToDate(start),
            mode: 'date',
            onChange: (event, date) => {
                if (event.type === 'set' && date) {
                    DateTimePickerAndroid.open({
                        value: date,
                        mode: 'time',
                        is24Hour: true,
                        onChange: (timeEvent, finalDate) => {
                            if (timeEvent.type === 'set' && finalDate) {
                                setStart(finalDate.getTime());
                            }
                        },
                    });
                }
            },
        });
    }

    // Allows user to select end date then time which is stored as a unix time stamp
    function openEndPicker() {
        DateTimePickerAndroid.open({
            value: timestampToDate(end),
            mode: 'date',
            onChange: (event, date) => {
                if (event.type === 'set' && date) {
                    DateTimePickerAndroid.open({
                        value: date,
                        mode: 'time',
                        is24Hour: true,
                        onChange: (timeEvent, finalDate) => {
                            if (timeEvent.type === 'set' && finalDate) {
                                setEnd(finalDate.getTime());
                            }
                        },
                    });
                }
            },
        });
    }

    // Validation checks before updating a routine
    async function handleSave() {
        if (name.trim() === "") {
            Alert.alert('Validation', 'Please enter a routine name.');
            return;
        }
        if (days === '0' && hours === '0' && mins === '0') {
            Alert.alert('Validation', 'Please enter an interval.');
            return;
        }
        const interval = buildInterval(days, hours, mins);
        await updateRoutine(
            db,
            Number(id),
            name.trim(),
            start.toString(),
            end.toString(),
            interval,
            description.trim() || undefined,
            state.scheduleId,
        );
        resetSchedule(dispatch);
        router.back();
    }

    // Deletes a routine bing bong bye bye 
    async function handleDelete() {
        await deleteRoutine(db, Number(id));
        resetSchedule(dispatch);
        router.back();
    }

    return (
        <>
        <Stack.Screen options={{ title: 'Edit Routine' }} />
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Edit Routine</Text>

            {/* Name Section */}
            <Text style={styles.label}>Name</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Routine name"
                placeholderTextColor="#9EB3C8"
            />

            {/* Desc Section */}
            <Text style={styles.label}>Description</Text>
            <TextInput
                style={[styles.input, styles.inputMultiline]}
                value={description}
                onChangeText={setDescription}
                placeholder="Description (optional)"
                placeholderTextColor="#9EB3C8"
                multiline
            />

            {/* Start Time Section */}
            <Text style={styles.label}>Start</Text>
            <Pressable
                style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                onPress={openStartPicker}
            >
                <Text style={styles.timePickerText}>{formatDateTime(start)}</Text>
            </Pressable>

            {/* End Time Section */}
            <Text style={styles.label}>End</Text>
            <Pressable
                style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                onPress={openEndPicker}
            >
                <Text style={styles.timePickerText}>{formatDateTime(end)}</Text>
            </Pressable>

            {/* Interval Section */}
            <Text style={styles.label}>Interval</Text>
            <View style={styles.intervalRow}>
                <View style={styles.intervalField}>
                    <TextInput
                        style={styles.intervalInput}
                        value={days}
                        onChangeText={setDays}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor="#9EB3C8"
                    />
                    <Text style={styles.intervalLabel}>Days</Text>
                </View>
                <View style={styles.intervalField}>
                    <TextInput
                        style={styles.intervalInput}
                        value={hours}
                        onChangeText={setHours}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor="#9EB3C8"
                    />
                    <Text style={styles.intervalLabel}>Hours</Text>
                </View>
                <View style={styles.intervalField}>
                    <TextInput
                        style={styles.intervalInput}
                        value={mins}
                        onChangeText={setMins}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor="#9EB3C8"
                    />
                    <Text style={styles.intervalLabel}>Mins</Text>
                </View>
            </View>

            {/* Schedule Section */}
            <Text style={styles.label}>Schedule</Text>
            <View style={styles.scheduleRow}>
                <Pressable
                    style={({ pressed }) => [styles.scheduleBtn, pressed && styles.pressed]}
                    onPress={() => router.push('/routines/selectSchedule')}
                >
                    <Text style={styles.scheduleBtnText}>
                        {state.scheduleName ? state.scheduleName : 'No Schedule'}
                    </Text>
                </Pressable>
                {state.scheduleId && (
                    <Pressable
                        style={({ pressed }) => [styles.removeScheduleBtn, pressed && styles.pressed]}
                        onPress={() => resetSchedule(dispatch)}
                    >
                        <Text style={styles.removeScheduleBtnText}>✕</Text>
                    </Pressable>
                )}
            </View>

            {/* Submit Button */}
            <Pressable style={({ pressed }) => [styles.saveBtn, pressed && styles.pressed]} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Save Changes</Text>
            </Pressable>

            {/* Delete Button */}
            <Pressable style={({ pressed }) => [styles.deleteBtn, pressed && styles.pressed]} onPress={handleDelete}>
                <Text style={styles.deleteBtnText}>Delete Routine</Text>
            </Pressable>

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
        padding: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1B5E8B',
        marginBottom: 16,
    },
    pressed: {
        opacity: 0.7,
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

    // Time picker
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

    // Interval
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

    // Schedule
    scheduleRow: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    scheduleBtn: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#D0DDE8',
    },
    scheduleBtnText: {
        fontSize: 15,
        color: '#1A2B3C',
    },
    removeScheduleBtn: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#C0392B',
    },
    removeScheduleBtnText: {
        color: '#C0392B',
        fontWeight: '700',
        fontSize: 15,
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
    },
    deleteBtnText: {
        color: '#C0392B',
        fontWeight: '700',
        fontSize: 16,
    },
});