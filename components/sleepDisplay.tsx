import {View, Text, StyleSheet, TextInput, ScrollView} from 'react-native';
import { useState } from 'react';
import AddButton from './TaskButton';
import {useSleepForm} from '../context/sleepContext';
import { getSleepLog, getAllSleepLogs } from '@/services/SleepService';
import { useSQLiteContext } from 'expo-sqlite';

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

    const loadSleepLogs = async () => {
        const allSleepLogs = (await getAllSleepLogs(db) as SleepLogType[]);
        setSleepLogs(allSleepLogs);
    }

    loadSleepLogs();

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
                                <Text>Sleep time: {new Date(log.sleepTime).toLocaleString()}</Text>
                                <Text>Wake time: {new Date(log.wakeTime).toLocaleString()}</Text>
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
        marginBottom: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#2b4560',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
})