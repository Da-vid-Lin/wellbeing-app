import { ScrollView } from 'react-native';
import TasksScreen from "./Tasks/viewTasks"

export default function TabLayout() {
    return (
        <ScrollView>
            <TasksScreen />
        </ScrollView>
    );
}
