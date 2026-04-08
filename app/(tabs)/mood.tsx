import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MoodEntriesComponent from "../../components/moodlog/MoodEntriesComponent";


export default function MoodScreen() {
    return (
        <SafeAreaView>
            <MoodEntriesComponent/>
        </SafeAreaView>
    );
}