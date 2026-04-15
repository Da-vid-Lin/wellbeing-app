import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { setIsAuth, setPassword, useJournalContext } from "@/context/JournalContext";
import { useState } from "react";
import { Stack, useRouter } from 'expo-router';

export default function EditJournalPasswd() {
    const { state, dispatch } = useJournalContext();
    const router = useRouter();
    const [newPass, setNewPass] = useState("");
    const [confirmNewPass, setConfirmNewPass] = useState("");

    const handleChangePassword = () => {
        if(!newPass) {
            Alert.alert("Error", "Please enter your password.");
            return;
        }

        if(!confirmNewPass) {
            Alert.alert("Error", "Please confirm your password.");
            return;
        }

        if(newPass != confirmNewPass) {
            Alert.alert("Error", "Both the password and confirm passwords must match.");
            return;
        }

        setPassword(dispatch, newPass);
        router.replace("/(tabs)/journal");
    };

    // confirmation message for password removal
    const handleRemovePassword = () => {
        Alert.alert(
            "Remove journal password?",
            "Are you sure you want to remove the password from your journal? Anyone using this device will be able to view your entries.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Remove",
                    style: "destructive",
                    onPress: () => {
                        setPassword(dispatch, "");
                        setIsAuth(dispatch, true);
                        router.replace("/(tabs)/journal");
                    },
                },
            ]
        );
    };
    
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Stack.Screen options={{ title: "Journal Password" }} />
            <Text style={styles.title}>Lock journal</Text>

            <View style={styles.card}>
                <Text style={styles.helperText}>
                    Set your journal password. Keep it somewhere safe — it can’t be recovered.
                </Text>

                <Text style={styles.label}>New password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter new password"
                    placeholderTextColor="#9EB3C8"
                    value={newPass}
                    onChangeText={setNewPass}
                    secureTextEntry
                />

                <Text style={styles.label}>Confirm new password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Re-enter new password"
                    placeholderTextColor="#9EB3C8"
                    value={confirmNewPass}
                    onChangeText={setConfirmNewPass}
                    secureTextEntry
                />

                <View style={styles.actionsRow}>
                    <Pressable 
                        style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
                        onPress={handleChangePassword}
                    >
                        <Text style={styles.primaryBtnText}>Save</Text>
                    </Pressable>
                </View>

                {typeof state.password === "string" && state.password.trim().length > 0 ? (
                    <View style={styles.dangerRow}>
                        <Pressable
                            style={({ pressed }) => [styles.dangerBtn, pressed && styles.pressed]}
                            onPress={handleRemovePassword}
                            accessibilityRole="button"
                        >
                            <Text style={styles.dangerBtnText}>Remove password</Text>
                        </Pressable>
                    </View>
                ) : null}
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
    dangerRow: {
        marginTop: 12,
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
        backgroundColor: "#FEE2E2",
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#FCA5A5",
    },
    dangerBtnText: {
        color: "#991B1B",
        fontWeight: "800",
        fontSize: 15,
    },
});
