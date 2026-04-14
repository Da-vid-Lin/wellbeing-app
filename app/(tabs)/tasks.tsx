import { ScrollView } from 'react-native';
import TaskDisplay from "../../components/ViewTasks";

export default function TabLayout() {
    return (
        <ScrollView>
            <TaskDisplay />
        </ScrollView>
    );
}
