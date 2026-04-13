import { ScrollView } from 'react-native';
import TaskScreen from './Tasks/createTasks';

export default function TaskPage() {
    return (
        <ScrollView>
            <TaskScreen />
        </ScrollView>
    );
}