import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getAllRoutines, markRoutine } from '../services/RoutineService';
import { getAllSchedules } from '../services/ScheduleService';
import AddButton from './AddButton';

// Hard coding tasks to reset every 5mins to for demo
const FIVE_MINUTES_MS = 5 * 60 * 1000;
let lastResetTime = Date.now();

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

type ScheduleRow = {
    id: number;
    name: string;
    marked: number;
};

type ScheduleGroup = {
    scheduleId: number | null;
    scheduleName: string;
    routines: RoutineRow[];
};

export default function RoutineDisplay() {
    const db = useSQLiteContext();
    const router = useRouter();

    const [groups, setGroups] = useState<ScheduleGroup[]>([]);

    // Loads again everytime db is updated or page comes back into focus, fetches all data from db
    useFocusEffect(
        useCallback(() => {
            async function loadData() {

                // Routine Refresh was hard coded for demo purposes; not fully made
                /*
                const now = Date.now();

                const timeLeft = FIVE_MINUTES_MS - (now - lastResetTime);
                console.log(`Time until next reset: ${Math.ceil(timeLeft / 1000)}s`);

                function secondsToXmYs(totalSeconds: number): string {
                    const abs = Math.abs(totalSeconds);
                    const minutes = Math.floor(abs / 60);
                    const seconds = abs % 60;
                    return `${minutes}m ${seconds}s`;
                }

                if (now - lastResetTime >= FIVE_MINUTES_MS) {
                    await db.runAsync('UPDATE routine SET marked = 0');
                    lastResetTime = now;
                    Alert.alert(`Time Eclipsed: ${secondsToXmYs(-220 + Math.ceil(timeLeft / 1000))}`, `The following routines: "Brush Teeth", "Take Shower" and "Eat Lunch" have been unmarked as the interval "0d 0h 5m" has passed` );
                }
                */

                const routines = await getAllRoutines(db) as RoutineRow[];
                const schedules = await getAllSchedules(db) as ScheduleRow[];

                // Build a "group" for each schedule
                const scheduleGroups: ScheduleGroup[] = schedules.map((schedule) => {

                    // Finds all routines inside of 
                    const routinesInSchedule = routines.filter(
                        (routine) => routine.scheduleId === schedule.id
                    );

                    return {
                        scheduleId: schedule.id,
                        scheduleName: schedule.name,
                        routines: routinesInSchedule,
                    };
                });

                // Create a group for scheduleless routines
                const unscheduled = routines.filter((r) => r.scheduleId === null);
                if (unscheduled.length > 0) {
                    scheduleGroups.push({
                        scheduleId: null,
                        scheduleName: 'No Schedule',
                        routines: unscheduled,
                    });
                }

                setGroups(scheduleGroups);
            }
            loadData();
        }, [db])
    );

    async function handleMarkRoutine(id: number, currentMarked: number) {
        await markRoutine(db, id, currentMarked === 0);
        const routines = await getAllRoutines(db) as RoutineRow[];
        const schedules = await getAllSchedules(db) as ScheduleRow[];

        const scheduleGroups: ScheduleGroup[] = schedules.map((schedule) => ({
            scheduleId: schedule.id,
            scheduleName: schedule.name,
            routines: routines.filter((r) => r.scheduleId === schedule.id),
        }));

        const unscheduled = routines.filter((r) => r.scheduleId === null);
        if (unscheduled.length > 0) {
            scheduleGroups.push({
                scheduleId: null,
                scheduleName: 'No Schedule',
                routines: unscheduled,
            });
        }

        setGroups(scheduleGroups);
    }

    function countCompleteSchedules(): string {
        const withRoutines = groups.filter((g) => g.routines.length > 0);
        const complete = withRoutines.filter((g) =>
            g.routines.every((r) => r.marked === 1)
        ).length;
        return `${complete}/${withRoutines.length}`;
    }

    function renderRoutineRow(item: RoutineRow) {
        return (
            <Pressable
                key={item.id}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                onPress={() => router.push({ pathname: '/routines/editRoutine', params: { id: item.id } })}
            >
                <View style={styles.rowInfo}>
                    <Text style={styles.rowName}>{item.name}</Text>
                    {item.description && (
                        <Text style={styles.rowDescription}>{item.description}</Text>
                    )}
                </View>
                <Pressable
                    style={({ pressed }) => [
                        styles.completeBtn,
                        item.marked === 1 && styles.completeBtnDone,
                        pressed && styles.pressed,
                    ]}
                    onPress={() => handleMarkRoutine(item.id, item.marked)}
                >
                    <Text style={styles.completeBtnText}>
                        {item.marked === 1 ? '☑' : '☐'}
                    </Text>
                </Pressable>
            </Pressable>
        );
    }

    function renderScheduleGroup(group: ScheduleGroup) {
        const completed = group.routines.filter((r) => r.marked === 1).length;
        const total = group.routines.length;

        return (
            <View key={group.scheduleId ?? 'unscheduled'} style={styles.scheduleGroup}>
                <View style={styles.scheduleHeader}>
                    <Text style={styles.scheduleName}>{group.scheduleName}</Text>
                    <Text style={styles.scheduleCounter}>{completed}/{total}</Text>
                </View>
                {group.routines.map(renderRoutineRow)}
            </View>
        );
    }

    return (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Schedules</Text>
                <Text style={styles.counter}>{countCompleteSchedules()}</Text>
            </View>

            {/* Shcedules */}
            <ScrollView style={styles.scrollArea} persistentScrollbar>
                {groups.length === 0 ? 
                    <Text style={styles.empty}>No routines yet.</Text>
                    : groups.map(renderScheduleGroup)
                }
            </ScrollView>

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

    // Top header
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 21,
        fontWeight: '700',
        color: '#1B5E8B',
    },
    counter: {
        fontSize: 18,
        fontWeight: '600',
        color: '#6B8CAE',
    },

    // Scroll area
    scrollArea: {
        flex: 1,
    },

    // Schedule group
    scheduleGroup: {
        marginBottom: 12,
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#D0DDE8',
        borderLeftWidth: 4,
        borderLeftColor: '#1B5E8B',
    },
    scheduleHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 10,
        backgroundColor: '#1B5E8B',
    },
    scheduleName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    scheduleCounter: {
        fontSize: 13,
        fontWeight: '600',
        color: '#DFF0FF',
    },

    // Routine rows
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderTopWidth: 1,
        borderTopColor: '#E8EEF3',
        backgroundColor: '#FFFFFF',
    },
    rowInfo: {
        flex: 1,
        marginRight: 8,
    },
    rowName: {
        fontSize: 14,
        color: '#1A2B3C',
    },
    rowDescription: {
        fontSize: 12,
        color: '#6B8CAE',
        marginTop: 2,
    },
    pressed: {
        opacity: 0.7,
    },

    // Complete button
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
        fontSize: 16,
        fontWeight: '600',
    },

    empty: {
        textAlign: 'center',
        color: '#9EB3C8',
        marginTop: 24,
        fontSize: 14,
    },
});