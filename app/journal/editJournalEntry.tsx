import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useState, useEffect } from "react";
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { updateJournal, getJournal, deleteJournal } from "@/services/JournalService";

type JournalEntryRow = {
    id: number;
    title: string;
    content: string;
    password: string;
    createdAt: number;
};

export default function EditJournalEntry() {
    const { id } = useLocalSearchParams(); 

    const db = useSQLiteContext();
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [dateCreated, setDateCreated] = useState<number>(Date.now());
    
    useEffect(() => {
        async function load() {
            const entry = await getJournal(db, Number(id)) as JournalEntryRow | null;
            if(!entry) return;

            setTitle(entry!.title);
            setContent(entry!.content);
            setDateCreated(entry!.createdAt);
        }
        load();
    }, [db, id]);

    const handleEditEntry = async () => {
        // todo create new entry
        if(!title) {
            Alert.alert("Edit journal entry", "Please enter a title for your journal entry.");
            return;
        }

        if(!content) {
            Alert.alert("Edit journal entry", "Got nothing to say about your day? You can do better than that!");
            return;
        }
        
        await updateJournal(db, Number(id), title, content);
        router.replace("/(tabs)/journal");
    };

    const handleDeleteEntry = async () => {
        Alert.alert(
          "Delete journal entry?",
          "This action cannot be undone. Are you sure you want to delete this entry?",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Delete",
              style: "destructive",
              onPress: async () => {
                await deleteJournal(db, Number(id));
                router.replace("/(tabs)/journal");
              },
            },
          ],
          { cancelable: true }
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Stack.Screen options={{ title: "Edit Journal Entry" }} />
            <Text style={styles.title}>Edit Journal Entry</Text>

            <View style={styles.card}>
                <Text style={styles.metaText}>Created: {(new Date(dateCreated)).toUTCString()}</Text>

                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Entry title"
                    placeholderTextColor="#9EB3C8"
                    value={title}
                    onChangeText={setTitle}
                />

                <Text style={styles.label}>Content</Text>
                <TextInput
                    style={[styles.input, styles.inputMultiline]}
                    placeholder="Update your entry..."
                    placeholderTextColor="#9EB3C8"
                    value={content}
                    onChangeText={setContent}
                    multiline
                />

                <View style={styles.actionsRow}>
                    <Pressable 
                        style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
                        onPress={handleEditEntry}
                    >
                        <Text style={styles.primaryBtnText}>Save</Text>
                    </Pressable>
                </View>

                <Pressable 
                    style={({ pressed }) => [styles.dangerBtn, pressed && styles.pressed]}
                    onPress={handleDeleteEntry}
                >
                    <Text style={styles.dangerBtnText}>Delete</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F0F4F8",
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#1B5E8B",
        marginBottom: 16,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 14,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    metaText: {
        fontSize: 13,
        color: "#6B8CAE",
        marginBottom: 2,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#1A2B3C",
        marginBottom: 6,
        marginTop: 12,
    },
    input: {
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: "#1A2B3C",
        borderWidth: 1,
        borderColor: "#D0DDE8",
    },
    inputMultiline: {
        height: 160,
        textAlignVertical: "top",
    },
    actionsRow: {
        flexDirection: "row",
        gap: 10,
        marginTop: 18,
    },
    pressed: {
        opacity: 0.7,
    },
    secondaryBtn: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#D0DDE8",
    },
    secondaryBtnText: {
        color: "#1A2B3C",
        fontWeight: "700",
        fontSize: 16,
    },
    primaryBtn: {
        flex: 1,
        backgroundColor: "#1B5E8B",
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: "center",
    },
    primaryBtnText: {
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: 16,
    },
    dangerBtn: {
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#F3B3B3",
        marginTop: 10,
    },
    dangerBtnText: {
        color: "#B42318",
        fontWeight: "700",
        fontSize: 16,
    },
});
