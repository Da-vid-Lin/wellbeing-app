// Simple component that creates a button that leads to a different screen
import { Href, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
    label: string;
    route: Href;
};

export default function AddButton({ label, route }: Props) {
    const router = useRouter();

    return (
        <Pressable
            style={({ pressed }) => [styles.addBtn, pressed && styles.pressed]}
            onPress={() => router.push(route)}
        >
            <Text style={styles.addBtnText}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    pressed: {
        opacity: 0.7,
    },
    addBtn: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    addBtnText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
});