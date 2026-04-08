import { useFocusEffect } from '@react-navigation/native';
//import { useRouter } from 'expo-router'; // U will need this later on 
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { getAllTasks } from '../services/TaskService';
import AddButton from './TaskButton';

type TaskRow = {
    id: number;
    name: string;
    description: string | null;
    completionDate: string;
    marked: number;
    createdAt: number;
};

export default function TaskDisplay() {
    const db = useSQLiteContext();
    //const router = useRouter(); // same with this

    const [tasks, setTasks] = useState<TaskRow[]>([]);

    // Loads again everytime db is updated or page comes back into focus, fetches all data from db
    useFocusEffect(
        useCallback(() => {
            async function loadTasks() {
                const result = await getAllTasks(db) as TaskRow[];
                setTasks(result);
            }

            loadTasks();
        }, [db])
    );

    // Creates a button for every task that exists
    // U gonna want to add a onPress={yap yap} for each task taking you to edit page too
    // Read comment in 2nd return first, tldr prolly need /tasks/editRoutine
    // Refer to how Routines are all done if u wanna just yk copy paste it slowly
    function createTaskBlock({ item }: { item: TaskRow }) {
        return (
            <Pressable
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            >
                <Text style={styles.rowName}>{item.name}</Text>
                <Text style={styles.taskDate}>{item.completionDate}</Text>
            </Pressable>
        );
    }

    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tasks</Text>
            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id.toString()}
                renderItem={createTaskBlock}
                ListEmptyComponent={
                    <Text style={styles.empty}>No tasks yet.</Text>
                }
                style={styles.list}
            />
            {/* For whoever is doing this section ur gonna want to make a folder in 
                app called tasks and then probably create a file inside that called
                like createTask so you can change `route="/tasks"` to something like
                `route="/tasks/createTask"`*/}
            <AddButton label="+ New Task" route="/tasks" />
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
        marginBottom: 8,
    },
    list: {
        flex: 1,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pressed: {
        opacity: 0.7,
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
    taskDate: {
        fontSize: 13,
        color: '#6B8CAE',
    },
    empty: {
        textAlign: 'center',
        color: '#9EB3C8',
        marginTop: 24,
        fontSize: 14,
    },
});