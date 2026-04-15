import { StyleSheet, View } from "react-native";
import PreviousEntryComponent from "../../components/moodlog/PreviousEntryComponent";

export default function MoodScreen(){
    return(
        <View style={styles.container}>
            <PreviousEntryComponent/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4F8',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
});


