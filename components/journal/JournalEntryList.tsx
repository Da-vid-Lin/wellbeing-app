import { setIsAuth, useJournalContext } from "@/context/JournalContext";
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { getAllJournals } from "../../services/JournalService";
import AddButton from "../AddButton";

type JournalEntryRow = {
    id: number;
    title: string;
    content: string;
    password: string;
    createdAt: number;
};

export default function JournalEntryList() {
    const db = useSQLiteContext();
    const router = useRouter();
    const { state, dispatch } = useJournalContext();

    const [entries, setEntries] = useState<JournalEntryRow[]>([]);

    // reload the component once it's been clicked back to focus
    // also reloads the list of journal entries from the db in doing this
    useFocusEffect(
        useCallback(() => {
            async function loadEntries() {
                const result = await getAllJournals(db) as JournalEntryRow[];
                setEntries(result);
            }

            loadEntries();
        }, [db])
    );
    

    function createEntryBlock({ item }: { item: JournalEntryRow }) {
        const date: Date = new Date(item.createdAt);
        return (
            <Pressable
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                onPress={() => router.push({ pathname: '/journal/editJournalEntry', params: { id: item.id } })}
            >
                <Text style={styles.rowName}>{item.title}</Text>
                <Text style={styles.rowDesc}>Created at: {date.toLocaleString()}</Text>
            </Pressable>
        );
    }

    return (
        <View style={styles.section}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>Your journal entries</Text>
                {/* check if there is currently a password set, otherwise don't show the "lock" button */}
                {typeof state.password === "string" && state.password.trim().length > 0 ? (
                    <Pressable
                        style={({ pressed }) => [styles.lockBtn, pressed && styles.pressed]}
                        onPress={() => setIsAuth(dispatch, false)}
                        accessibilityRole="button"
                    >
                        <Text style={styles.lockBtnText}>Lock</Text>
                    </Pressable>
                ) : null}
            </View>
            <FlatList
                persistentScrollbar
                data={entries}
                keyExtractor={(item) => item.id.toString()}
                renderItem={createEntryBlock}
                ListEmptyComponent={
                    <Text style={styles.empty}>No entries... yet.</Text>
                }
                style={styles.list}
            />
            <AddButton label="Set Password" route="/journal/editJournalPasswd" />
            <AddButton label="+ New Journal Entry" route="/journal/createJournalEntry" />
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
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8,
        gap: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1B5E8B',
        flex: 1,
    },
    lockBtn: {
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: "#D0DDE8",
    },
    lockBtnText: {
        color: "#1A2B3C",
        fontWeight: "700",
        fontSize: 14,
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

    // Rows (journal entry buttons)
    row: {
        flexDirection: 'column',
        // flexDirection: 'row',
        // alignItems: 'center',
        // justifyContent: 'space-between',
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
    rowDesc: {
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