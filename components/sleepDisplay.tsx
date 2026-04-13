import {View, Text, StyleSheet, TextInput, ScrollView, Pressable, Alert} from 'react-native';
import { useEffect, useState } from 'react';
import AddButton from './TaskButton';
import { getSleepLog, getAllSleepLogs, updateSleepLog, deleteSleepLog } from '@/services/SleepService';
import { useSQLiteContext } from 'expo-sqlite';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { formatDateTime, timestampToDate } from '@/utils/formatTime';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

type SleepLogType = {
    id: number;
    sleepTime: number;
    wakeTime: number;
    createdAt: number;
}

export default function SleepDisplay(){
    const db = useSQLiteContext();
    const [sleepLogs, setSleepLogs] = useState<SleepLogType[]>([]);
    const [editingLogId, setEditingLogId] = useState<number | null>(null);
    const [editingSleepTime, setEditingSleepTime] = useState<number | null>(null);
    const [editingWakeTime, setEditingWakeTime] = useState<number | null>(null);

    const [hoursSleepGoal, setHoursSleepGoal] = useState(8);
    const [newHoursSleepGoal, setNewHoursSleepGoal] = useState('');
    const [editGoals, setEditGoals] = useState(false);

    //const [sleepTimeGoal, setSleepTimeGoal] = useState<Date | null>(null);
    //const [wakeTimeGoal, setWakeTimeGoal] = useState<Date | null>(null);
    //const [timeThreshold, setTimeTheshold] = useState<number | null>(null);

    //const [sleepTimeGoalText, setSleepTimeGoalText] = useState('');
    // [wakeTimeGoalText, setWakeTimeGoalText] = useState('');
    //const [timeThresholdText, setTimeThresholdText] = useState('');

    //const [newSleepTime, setNewSleepTime] = useState<Date | null>(null);
    //const [newWakeTime, setNewWakeTime] =  useState<Date | null>(null);
    //const [newThreshold, setNewThreshold] = useState<number | null>(null);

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

    /*
    function openSleepTimePicker(){
        DateTimePickerAndroid.open({
            value: newSleepTime ? newSleepTime : new Date(),
            mode:'time',
            is24Hour: true,
            onChange: (timeEvent, selectedTime) => {
                if (timeEvent.type === 'set' && selectedTime){
                    setNewSleepTime(selectedTime);
                }
            }
        })
    }

    function openWakeTimePicker(){
        DateTimePickerAndroid.open({
            value: newWakeTime ? newWakeTime : new Date(),
            mode:'time',
            is24Hour: true,
            onChange: (timeEvent, selectedTime) => {
                if (timeEvent.type === 'set' && selectedTime){
                    setNewWakeTime(selectedTime);
                }
            }
        })
    }
    */


    /*
    const handleSaveGoals = () => {
        if (!newSleepTime){
            Alert.alert("Enter a sleep time goal");
            return;
        }
        if (!newWakeTime){
            Alert.alert("Enter a wake time goal");
            return;
        }

        setSleepTimeGoal(newSleepTime);
        setWakeTimeGoal(newWakeTime);

        setSleepTimeGoalText(newSleepTime.toLocaleTimeString());
        setWakeTimeGoalText(newWakeTime.toLocaleTimeString());

        setEditGoals(false);
    }*/

    const handleSaveHourGoal = () => {
        if (!Number.isInteger(parseInt(newHoursSleepGoal))){
            Alert.alert("Enter a whole number of hours");
            return;
        }
        if (parseInt(newHoursSleepGoal) <= 0){
            Alert.alert("Enter a number greater than zero");
            return;
        }
        if (parseInt(newHoursSleepGoal) >= 24){
            Alert.alert("Enter a number less than 24 hours");
            return;
        }
        setHoursSleepGoal(parseInt(newHoursSleepGoal));
        setEditGoals(false);
    }

    /*
    const sleepGoalMet = (sleepTime : number, wakeTime: number) => {
        var sleepHours = new Date(sleepTime).getHours();
        var sleepMins = new Date(sleepTime).getMinutes();
        var wakeHours = new Date(wakeTime).getHours();
        var wakeMins = new Date(wakeTime).getMinutes();

        if (!sleepTimeGoal || !wakeTimeGoal){
            return false;
        }

        if (sleepHours === sleepTimeGoal.getHours() && wakeHours === wakeTimeGoal.getHours()){
            if (sleepMins === sleepTimeGoal.getMinutes() && wakeMins === wakeTimeGoal.getMinutes()){
                return true;
            }
        }
        return false;
    }
    */

    const calcSleepHours = (sleepTime:number, wakeTime: number) => {
        return Math.floor(Math.abs(sleepTime - wakeTime) / 36e5)
    } 

    const calcSleepMins = (sleepTime:number, wakeTime: number) => {
        var totalMins = Math.abs(sleepTime - wakeTime) / 6e4;
        return totalMins - calcSleepHours(sleepTime,wakeTime)*60 
    } 

    const sleepGoalMet = (sleepTime:number, wakeTime:number) => {
        return calcSleepHours(sleepTime,wakeTime) >= hoursSleepGoal;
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
                    {editGoals ? (
                        <>
                        <Text style={styles.label}>Set Sleep Goal Hours:</Text>
                        <TextInput
                                placeholder={hoursSleepGoal.toString()}
                                onChangeText={setNewHoursSleepGoal}
                                style={styles.input}
                                keyboardType='numeric'
                        ></TextInput>
                        </>
                    ):(
                        <Text style={styles.cardTitle}>Aim to sleep <Text style={styles.cardEmphasis}>{hoursSleepGoal} hours</Text>!</Text>
                    )}
                </View>

                {/** 
                <View style={styles.row}>
                        <View>
                            <Text style={styles.label}>Sleep Time</Text>
                            {editGoals ? (
                                <Pressable
                                    style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                                    onPress={openSleepTimePicker}>
                                    <Text style={styles.timePickerText}>{newSleepTime ? newSleepTime.toLocaleTimeString() : 'Select'}</Text>
                                </Pressable>
                            ):(
                                <Text style={{textAlign:'center'}}>{sleepTimeGoalText ? (sleepTimeGoalText):("None Set")}</Text>
                            )}
                            
                        </View>
                        <View>
                            <Text style={styles.label}>Wake Time</Text>
                            {editGoals ? (
                                <Pressable
                                    style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                                    onPress={openWakeTimePicker}>
                                    <Text style={styles.timePickerText}>{newWakeTime ? newWakeTime.toLocaleTimeString() : 'Select'}</Text>
                                </Pressable>
                            ): (
                                <Text style={{textAlign:'center'}}>{wakeTimeGoal ? (wakeTimeGoalText):("None Set")}</Text>
                            )}
                            
                        </View>
                        <View>
                            
                            <Text style={styles.label}>Threshold (mins)</Text>
                            {editGoals ? (
                                <TextInput
                                placeholder={timeThresholdText}
                                onChangeText={setTimeThresholdText}
                                style={styles.input}
                                ></TextInput>
                            ):(
                                <Text>{timeThresholdText ? (timeThresholdText) : ("None Set")}</Text>
                            )}
                            
                        </View>
                </View>
                */}
                <View>
                    {editGoals ? (
                        <View style={styles.btnRow}>
                            <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={handleSaveHourGoal}>
                                <Text style={styles.btnText}>Save</Text>
                            </Pressable>
                            <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
                                    onPress={() => setEditGoals(false)}>
                                <Text style={styles.btnText}>Cancel</Text>
                            </Pressable>
                        </View>
                    ):(
                        <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={()=>setEditGoals(true)}>
                            <Text style={styles.btnText}>Update Goal</Text>
                        </Pressable>
                    )} 
                </View>
            </View>
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Sleep History</Text>
                    
                </View>
                <AddButton label="+ New Sleep Log" route="/sleep/createSleepLog"></AddButton>
                {
                    sleepLogs.length === 0 ? (
                        <Text style={styles.emptyText}>No sleep history found.</Text>
                    ) : (
                        sleepLogs.map((log)=>(
                            <View key={log.id} style={styles.card}>
                                {editingLogId === log.id ? (
                                    <>
                                    <Text style={styles.label}>Sleep Time</Text>
                                    <Pressable
                                        style={({ pressed }) => [styles.timePicker, pressed && styles.pressed]}
                                        onPress={openStartPicker}>
                                    <Text style={styles.timePickerText}>{editingSleepTime ? formatDateTime(editingSleepTime) : 'Select date & time'}</Text>
                                    </Pressable>
                                    <Text style={styles.label}>Wake Time</Text>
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
                                    {sleepGoalMet(log.sleepTime,log.wakeTime) && (
                                        <>
                                        <View style={styles.row}>
                                            <Text>
                                                <FontAwesome6 name="calendar-check" size={18} color="black" />
                                                <Text style={styles.cardTitle}> Goal Met!</Text>
                                            </Text>
                                        </View>
                                        
                                        </>
                                    )}
                                    <View style={styles.row}>
                                        <View style={styles.col}>
                                            <Text style={styles.cardTitle}>Sleep time</Text>
                                            <Text style={styles.cardBody}>{new Date(log.sleepTime).toLocaleTimeString()}</Text>
                                            <Text style={styles.cardSmall}>{new Date(log.sleepTime).toLocaleDateString()}</Text>
                                        </View>
                                        <View style={{alignItems:'center'}}>
                                            <FontAwesome6 name="arrow-right" size={24} color="black" />
                                            <Text style={styles.cardSmall}>{calcSleepHours(log.sleepTime,log.wakeTime)}hrs</Text>
                                            <Text style={styles.cardSmall}>{calcSleepMins(log.sleepTime,log.wakeTime)}mins</Text>
                                        </View>
                                        <View style={styles.col}>
                                            <Text style={styles.cardTitle}>Wake time</Text>
                                            <Text style={styles.cardBody}>{new Date(log.wakeTime).toLocaleTimeString()}</Text>
                                            <Text style={styles.cardSmall}>{new Date(log.wakeTime).toLocaleDateString()}</Text>
                                        </View>
                                    </View>
                                    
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
        fontSize: 21,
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
    cardTitle:{
        fontWeight:'600',
        fontSize: 18,
        color: '#1A2B3C',
        textAlign:'center',
    },
    cardBody:{
        fontWeight:'500',
        fontSize: 15,
        color: '#1A2B3C',
        textAlign:'center',
    },
    cardSmall:{
        fontSize: 14,
        fontStyle: 'italic',
        fontWeight:'500',
        opacity: 0.5,
    },
    cardEmphasis:{
      color:'#2373a8',
      fontWeight:'800',
      fontStyle:'italic',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E8EEF3',
    },
    col:{
        flexDirection:'column',
        alignItems:'center',
        textAlign:'center',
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
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginHorizontal:5,
        fontSize: 15,
        color: '#1A2B3C',
        borderWidth: 1,
        borderColor: '#D0DDE8',
        textAlign:'center',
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
        textAlign:'center',
        fontStyle:'italic',
        opacity:0.8,
    },

})