import { ScrollView } from 'react-native';
import TaskDisplay from "../../components/viewTasks";

export default function TabLayout() {
    return (
        <ScrollView>
            <TaskDisplay />
        </ScrollView>
    );
}
