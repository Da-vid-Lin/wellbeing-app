import {View, Text, StyleSheet, TextInput, ScrollView, Pressable, Alert} from 'react-native';
import { useEffect, useState } from 'react';
import AddButton from './TaskButton';
import {useSleepForm} from '../context/sleepContext';
import { getSleepLog, getAllSleepLogs, updateSleepLog, deleteSleepLog } from '@/services/SleepService';
import { useSQLiteContext } from 'expo-sqlite';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { formatDateTime, timestampToDate } from '@/utils/formatTime';
import { deleteTask } from '@/services/TaskService';

type SleepLogType = {
    id: number;
    sleepTime: number;
    wakeTime: number;
    createdAt: number;
}

export default function SleepDisplay(){
    const db = useSQLiteContext();
    const { state, dispatch } = useSleepForm();
    
    const [sleepLogs, setSleepLogs] = useState<SleepLogType[]>([]);
    const [editingLogId, setEditingLogId] = useState<number | null>(null);
    const [editingSleepTime, setEditingSleepTime] = useState<number | null>(null);
    const [editingWakeTime, setEditingWakeTime] = useState<number | null>(null);

    const loadSleepLogs = async () => {
        const allSleepLogs = (await getAllSleepLogs(db) as SleepLogType[]);
        setSleepLogs(allSleepLogs);
    }

    const startEditLog = (log: SleepLogType) => {
        setEditingLogId(log.id);
    }

    const handleSaveLogEdit = async () => {
        if (editingLogId === null || !editingSleepTime){
            Alert.alert('Enter Sleep time');
            return;
        }
        if (!editingWakeTime){
            Alert.alert('Enter Wake time');
            return;
        }
        if (editingSleepTime >= editingWakeTime){
            Alert.alert('Sleep time must not be later than wake time.');
            return;
        }
            
        if (editingSleepTime >= Date.now()){
            Alert.alert('Sleep time cannot be in the future.');
            return;
        }

        if (editingWakeTime >= Date.now()){
            Alert.alert('Wake time cannot be in the future.');
            return;
        }

        await updateSleepLog(db, editingLogId, editingSleepTime, editingWakeTime);

        setEditingLogId(null);
        setEditingSleepTime(null);
        setEditingWakeTime(null);

        await loadSleepLogs();
        
    }

    const handleDeleteLog = async (id: number) => {
        try{
            await deleteSleepLog(db, id)
            await loadSleepLogs();
        } catch (err){
            Alert.alert('Error deleting');
        }
        
    }

    // Allows user to select start date then time which is stored as a unix time stamp
    function openStartPicker() {
        DateTimePickerAndroid.open({
            value: editingSleepTime ? timestampToDate(editingSleepTime) : new Date(),
            mode: 'date',
            onChange: (event, date) => {
                if (event.type === 'set' && date) {
                    DateTimePickerAndroid.open({
                        value: date,
                        mode: 'time',
                        is24Hour: true,
                        onChange: (timeEvent, finalDate) => {
                            if (timeEvent.type === 'set' && finalDate) {
                                setEditingSleepTime(finalDate.getTime());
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
            value: editingWakeTime ? timestampToDate(editingWakeTime) : new Date(),
            mode: 'date',
            onChange: (event, date) => {
                if (event.type === 'set' && date) {
                    DateTimePickerAndroid.open({
                        value: date,
                        mode: 'time',
                        is24Hour: true,
                        onChange: (timeEvent, finalDate) => {
                            if (timeEvent.type === 'set' && finalDate) {
                                setEditingWakeTime(finalDate.getTime());
                            }
                        },
                    });
                }
            },
        });
    }

    useEffect(() => {
        const initAndLoadData = async () => {
            try {
                await loadSleepLogs();
            }
            catch (err){
                Alert.alert("Error")
            }
        }

        initAndLoadData();
    }, [db]);

    return(
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Sleep Goal</Text>
                </View>
                <View style={styles.row}>
                        <View>
                            <Text style={styles.label}>Sleep Time</Text>
                            <TextInput
                                style={styles.input}
                            ></TextInput>
                        </View>
                        <View>
                            <Text style={styles.label}>Wake Time</Text>
                            <TextInput
                                style={styles.input}
                            ></TextInput>
                        </View>
                        <View>
                            <Text style={styles.label}>Threshold</Text>
                            <TextInput
                                style={styles.input}
                            ></TextInput>
                        </View>
                    </View>
                <AddButton label="+ New Sleep Log" route="/sleep/createSleepLog"></AddButton>
            </View>
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Sleep History</Text>
                </View>
                {
                    sleepLogs.length === 0 ? (
                        <Text style={styles.emptyText}>No sleep history found.</Text>
                    ) : (
                        sleepLogs.map((log)=>(
                            <View key={log.id} style={styles.card}>
                                {editingLogId === log.id ? (
                                    <>
                                    <Text style={styles.label}>Start</Text>
                                    <Pressable
                                        style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                                        onPress={openStartPicker}>
                                    <Text style={styles.timePickerText}>{editingSleepTime ? formatDateTime(editingSleepTime) : 'Select date & time'}</Text>
                                    </Pressable>
                                    <Text style={styles.label}>End</Text>
                                    <Pressable
                                        style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                                        onPress={openEndPicker}>
                                        <Text style={styles.timePickerText}>{editingWakeTime ? formatDateTime(editingWakeTime) : 'Select date & time'}</Text>
                                    </Pressable>
                                    <View style={styles.btnRow}>
                                        <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={handleSaveLogEdit}>
                                            <Text style={styles.btnText}>Save</Text>
                                        </Pressable>
                                        <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
                                            onPress={() => setEditingLogId(null)}>
                                            <Text style={styles.btnText}>Cancel</Text>
                                        </Pressable>
                                    </View>
                                    </>
                                ):(
                                    <>
                                    <Text>Sleep time: {new Date(log.sleepTime).toLocaleString()}</Text>
                                    <Text>Wake time: {new Date(log.wakeTime).toLocaleString()}</Text>
                                    <View style={styles.btnRow}>
                                        <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={() => startEditLog(log)}>
                                            <Text style={styles.btnText}>Edit</Text>
                                        </Pressable>
                                        <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
                                            onPress={() => handleDeleteLog(log.id)}>
                                            <Text style={styles.btnText}>Delete</Text>
                                        </Pressable>
                                    </View>
                                    </>
                                )}
                                
                            </View>
                        ))
                    )
                }
            </View>
        </ScrollView>
        
    ) ;
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1B5E8B',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        marginVertical: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#2b4560',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E8EEF3',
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
    emptyText: {  
        fontSize: 14,
        fontStyle: 'italic',
        opacity: 0.6,
    },
    // button
    pressed: {
        opacity: 0.7,
    },
    btn: {
        flex:1,
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        padding: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    btnText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
    btnRow:{
        flexDirection: 'row',
        gap: 12,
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

})