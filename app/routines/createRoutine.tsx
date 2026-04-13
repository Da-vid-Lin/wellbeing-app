import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Stack, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { resetSchedule, useRoutineForm } from '../../context/RoutineFormContext';
import { createRoutine } from '../../services/RoutineService';
import { buildInterval, formatDateTime, timestampToDate } from '../../utils/formatTime';

export default function CreateRoutineScreen() {
    const db = useSQLiteContext();
    const router = useRouter();
    const { state, dispatch } = useRoutineForm();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [start, setStart] = useState<number | null>(null);
    const [end, setEnd] = useState<number | null>(null);
    const [days, setDays] = useState('0');
    const [hours, setHours] = useState('0');
    const [mins, setMins] = useState('0');

    // Takes global context for schedule information to use 
    const { scheduleId, scheduleName } = state;

    // Allows user to select start date then time which is stored as a unix time stamp
    function openStartPicker() {
        DateTimePickerAndroid.open({
            value: start ? timestampToDate(start) : new Date(),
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
            value: end ? timestampToDate(end) : new Date(),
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

    // Validation checks before creating a routine
    async function handleCreate() {
        const missing: string[] = [];

        if (name.trim() === "") {
            missing.push('Please enter a routine name.')
        }

        if (!start) {
            missing.push('Please select a start time.')
        }

        if (!end) {
            missing.push('Please select an end time.')
        }

        if (!scheduleId) {
            missing.push('Please select a schedule.')
        }

        if (days === '0' && hours === '0' && mins === '0') {
            missing.push('Please enter an interval.')
        }

        if (start && end && end <= start) {
            missing.push('End time must be after Start time.');
        }

        if (missing.length === 1) {
            Alert.alert('Validation', missing[0]);
            return;
        }
        else if (missing.length > 1) {
            Alert.alert('Validation', `Please fill in required fields`);
            return;
        }
    
        const interval = buildInterval(days, hours, mins);
        await createRoutine(db, name.trim(), start!.toString(), end!.toString(), interval, scheduleId, description.trim() || undefined);
        resetSchedule(dispatch);
        router.replace('/(tabs)/tasks');
    }

    return (
        <>
        <Stack.Screen options={{ title: 'Create Routine' }} />
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Create Routine</Text>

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
                <Text style={styles.timePickerText}>{start ? formatDateTime(start) : 'Select date & time'}</Text>
            </Pressable>

            {/* End Time Section */}
            <Text style={styles.label}>End</Text>
            <Pressable
                style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                onPress={openEndPicker}
            >
                <Text style={styles.timePickerText}>{end ? formatDateTime(end) : 'Select date & time'}</Text>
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
            <Text style={styles.label}>Schedule Group</Text>
            <Pressable
                style={({ pressed }) => [styles.scheduleBtn, pressed && styles.pressed]}
                onPress={() => router.push('/routines/selectSchedule')}
            >
                <Text style={styles.scheduleBtnText}>
                    {scheduleName ? scheduleName : 'Select Schedule'}
                </Text>
            </Pressable>

            {/* Submit Button */}
            <Pressable
                style={({ pressed }) => [styles.createBtn, pressed && styles.pressed]}
                onPress={handleCreate}
            >
                <Text style={styles.createBtnText}>Create Routine</Text>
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

    // Interval Row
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
    scheduleBtn: {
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
    createBtn: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 28,
    },
    createBtnText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 16,
    },
});