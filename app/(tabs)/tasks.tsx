import { StyleSheet, View } from 'react-native';
import TaskDisplay from "../../components/ViewTasks";

export default function TabLayout() {
    return (
        <View style={styles.container}>
            <TaskDisplay />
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