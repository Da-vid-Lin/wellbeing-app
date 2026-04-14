import { StyleSheet, View } from 'react-native';
import RoutineDisplay from '../../components/RoutineDisplay';

export default function TasksScreen() {
    return (
        <View style={styles.container}>
            <RoutineDisplay />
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