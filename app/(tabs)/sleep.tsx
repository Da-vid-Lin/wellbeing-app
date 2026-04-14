import SleepDisplay from '@/components/sleepDisplay';
import { Text, View, StyleSheet } from 'react-native';

export default function SleepScreen() {
    return (
        <View style={styles.container}>
            <SleepDisplay></SleepDisplay>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4F8',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
});