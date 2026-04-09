import { StyleSheet, Text, View } from 'react-native';
import JournalEntryList from "../../components/journal/JournalEntryList";

export default function JournalScreen() {
    return (
        <View style={styles.container}>
            <JournalEntryList />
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