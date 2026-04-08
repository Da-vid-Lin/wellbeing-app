import { StyleSheet, View } from 'react-native';
import RoutineDisplay from '../../components/RoutineDisplay';
import TaskDisplay from '../../components/TaskDisplay';

export default function TasksScreen() {
    return (
        <View style={styles.container}>
            <TaskDisplay />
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