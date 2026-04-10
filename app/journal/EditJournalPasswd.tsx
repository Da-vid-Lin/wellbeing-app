import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function EditJournalPasswd() {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Lock journal</Text>

            <View style={styles.card}>
                <Text style={styles.helperText}>
                    Set your journal password. Keep it somewhere safe — it can’t be recovered.
                </Text>

                <Text style={styles.label}>Current password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter current password"
                    placeholderTextColor="#9EB3C8"
                    secureTextEntry
                />

                <Text style={styles.label}>New password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter new password"
                    placeholderTextColor="#9EB3C8"
                    secureTextEntry
                />

                <Text style={styles.label}>Confirm new password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Re-enter new password"
                    placeholderTextColor="#9EB3C8"
                    secureTextEntry
                />

                <View style={styles.actionsRow}>
                    <Pressable style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}>
                        <Text style={styles.secondaryBtnText}>Cancel</Text>
                    </Pressable>
                    <Pressable style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
                        <Text style={styles.primaryBtnText}>Save</Text>
                    </Pressable>
                </View>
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
    helperText: {
        fontSize: 13,
        color: "#6B8CAE",
        lineHeight: 18,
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
});
