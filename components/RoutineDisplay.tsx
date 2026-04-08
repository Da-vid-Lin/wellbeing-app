import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { getAllRoutines, markRoutine } from '../services/RoutineService';
import AddButton from './TaskButton';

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
    scheduleName: string | null;
};

export default function RoutineDisplay() {
    const db = useSQLiteContext();
    const router = useRouter();

    const [routines, setRoutines] = useState<RoutineRow[]>([]);

    // Loads again everytime db is updated or page comes back into focus, fetches all data from db
    useFocusEffect(
        useCallback(() => {
            async function loadRoutines() {
                const result = await getAllRoutines(db) as RoutineRow[];
                setRoutines(result);
            }

            loadRoutines();
        }, [db])
    );

    // Marks a routine as done or not
    async function handleMarkRoutine(id: number, currentMarked: number) {
        await markRoutine(db, id, currentMarked === 0);
        const result = await getAllRoutines(db) as RoutineRow[];
        setRoutines(result);
    }

    // Creates a button for every routine that exists
    function createRoutineBlock({ item }: { item: RoutineRow }) {
        return (
            <Pressable
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                onPress={() => router.push({ pathname: '/routines/editRoutine', params: { id: item.id } })}
            >
                <View style={styles.rowInfo}>
                    <Text style={styles.rowName}>{item.name}
                        <Text style={styles.rowSchedule}>{item.scheduleName ? `   (${item.scheduleName})` : ""}</Text>
                    </Text> 
                    {item.description && (
                        <Text style={styles.rowDescription}>{item.description}</Text>
                    )}
                </View>
                <Pressable
                    style={({ pressed }) => [styles.completeBtn, item.marked === 1 && styles.completeBtnDone, pressed && styles.pressed]}
                    onPress={() => handleMarkRoutine(item.id, item.marked)}
                >
                    <Text style={styles.completeBtnText}>{item.marked === 1 ? 'Done' : 'Complete'}</Text>
                </Pressable>
            </Pressable>
        );
    }

    return (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Routines</Text>
                <Text style={styles.counter}>{routines.filter(r => r.marked === 1).length}/{routines.length}</Text>
            </View>
            <FlatList
                style={styles.list} 
                data={routines}
                keyExtractor={(item) => item.id.toString()}
                renderItem={createRoutineBlock}
                ListEmptyComponent={<Text style={styles.empty}>No routines yet.</Text>}
            />
            <AddButton label="+ New Routine" route="/routines/createRoutine" />
        </View>
    );
}

const styles = StyleSheet.create({
    section: {
        flex: 1,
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
    list: {
        flex: 1,
    },
    pressed: {
        opacity: 0.7,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    counter: {
        fontSize: 18,
        fontWeight: '600',
        color: '#6B8CAE',
    },

    // Rows
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E8EEF3',
    },
    rowName: {
        fontSize: 15,
        color: '#1A2B3C',
        flex: 1,
        marginRight: 8,
    },
    rowInfo: {
        flex: 1,
        marginRight: 8,
    },
    rowDescription: {
        fontSize: 13,
        color: '#6B8CAE',
        marginTop: 2,
    },
    rowSchedule: {
        fontSize: 12,
        color: '#9EB3C8',
        marginTop: 2,
    },

    // Buttons
    completeBtn: {
        backgroundColor: '#1B5E8B',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    completeBtnDone: {
        backgroundColor: '#2E7D32',
    },
    completeBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '600',
    },
    empty: {
        textAlign: 'center',
        color: '#9EB3C8',
        marginTop: 24,
        fontSize: 14,
    },
});