import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { setIsAuth, useJournalContext } from "@/context/JournalContext";

export default function UnlockJournal() {
    const { state, dispatch } = useJournalContext();
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleUnlock = () => {
        if(!password) {
            Alert.alert("Error", "Please enter a password.");
            return;
        }

        if(state.password != password) {
            Alert.alert("Error", "The password you have entered is incorrect. Please try again.");
            return;
        }

        setIsAuth(dispatch, true);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Unlock journal</Text>

            <View style={styles.card}>
                <Text style={styles.helperText}>
                    Your journal is currently locked with a password. Enter your journal password to view your entries.
                </Text>

                <Text style={styles.label}>Current password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor="#9EB3C8"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                <Pressable
                    style={({ pressed }) => [styles.checkboxRow, pressed && styles.pressed]}
                    onPress={() => setShowPassword((v) => !v)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: showPassword }}
                >
                    <View style={[styles.checkboxBox, showPassword && styles.checkboxBoxChecked]}>
                        {showPassword ? <Text style={styles.checkboxMark}>✓</Text> : null}
                    </View>
                    <Text style={styles.checkboxLabel}>Show password</Text>
                </Pressable>

                <View style={styles.actionsRow}>
                    <Pressable
                        style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
                        onPress={handleUnlock}
                    >
                        <Text style={styles.primaryBtnText}>Unlock</Text>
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
    checkboxRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 14,
        gap: 10,
    },
    checkboxBox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: "#D0DDE8",
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxBoxChecked: {
        borderColor: "#1B5E8B",
        backgroundColor: "#1B5E8B",
    },
    checkboxMark: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700",
        lineHeight: 16,
    },
    checkboxLabel: {
        fontSize: 15,
        color: "#1A2B3C",
        fontWeight: "500",
    },
    actionsRow: {
        flexDirection: "row",
        gap: 10,
        marginTop: 18,
    },
    pressed: {
        opacity: 0.7,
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
