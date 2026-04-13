import {ScrollView, Text, StyleSheet, Pressable, View, TextInput, Alert} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { formatDateTime, timestampToDate } from '../../utils/formatTime';
import { createSleepLog } from '@/services/SleepService';

export default function CreateSleepLogScreen(){
    const db = useSQLiteContext();
    const router = useRouter();

    const [start, setStart] = useState<number | null>(null);
    const [end, setEnd] = useState<number | null>(null);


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
                if (!start) {
                    Alert.alert('Validation', 'Please select a start time.');
                    return;
                }
        
                if (!end) {
                    Alert.alert('Validation', 'Please select an end time.');
                    return;
                }

                if (start >= end){
                    Alert.alert('Validation', 'Sleep time must not be later than wake time.');
                    return;
                }
            
                if (start >= Date.now()){
                    Alert.alert('Validation', 'Sleep time cannot be in the future.');
                    return;
                }

                if (end >= Date.now()){
                    Alert.alert('Validation', 'Wake time cannot be in the future.');
                    return;
                }

                await createSleepLog(db, start, end)
                router.replace('/(tabs)/sleep');
            }

    return(
        <>
        <Stack.Screen options={{title:"Create Sleep Log"}}/>
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Start Time Section */}
            <Text style={styles.label}>Sleep Time</Text>
            <Pressable
                style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                onPress={openStartPicker}
            >
            <Text style={styles.timePickerText}>{start ? formatDateTime(start) : 'Select date & time'}</Text>
            </Pressable>
            
            {/* End Time Section */}
            <Text style={styles.label}>Wake Time</Text>
            <Pressable
                style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                onPress={openEndPicker}
            >
            <Text style={styles.timePickerText}>{end ? formatDateTime(end) : 'Select date & time'}</Text>
            </Pressable>
                {/* Submit Button */}
                <Pressable
                    style={({ pressed }) => [styles.createBtn, pressed && styles.pressed]}
                    onPress={handleCreate}
                >
                <Text style={styles.createBtnText}>Create Sleep Log</Text>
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
        fontSize: 18,
        fontWeight: '700',
        color: '#1A2B3C',
        marginBottom: 6,
        marginTop: 12,
        textAlign:'center',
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
        textAlign:'center',
        fontStyle:'italic',
        opacity:0.8,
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