import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useState } from "react";

type JournalEntryRow = {
    id: number;
    title: string;
    content: string;
    creationTime: Date;
    lastModified: Date;
};

export default function EditJournalEntry() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Edit Journal Entry</Text>

            <View style={styles.card}>
                <Text style={styles.metaText}>Created: —</Text>
                <Text style={styles.metaText}>Last modified: —</Text>

                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Entry title"
                    placeholderTextColor="#9EB3C8"
                    onChangeText={setTitle}
                />

                <Text style={styles.label}>Content</Text>
                <TextInput
                    style={[styles.input, styles.inputMultiline]}
                    placeholder="Update your entry..."
                    placeholderTextColor="#9EB3C8"
                    onChangeText={setContent}
                    multiline
                />

                <View style={styles.actionsRow}>
                    <Pressable style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}>
                        <Text style={styles.secondaryBtnText}>Discard</Text>
                    </Pressable>
                    <Pressable style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
                        <Text style={styles.primaryBtnText}>Save</Text>
                    </Pressable>
                </View>

                <Pressable style={({ pressed }) => [styles.dangerBtn, pressed && styles.pressed]}>
                    <Text style={styles.dangerBtnText}>Delete Entry</Text>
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
