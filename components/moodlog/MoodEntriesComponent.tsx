import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddEntryComponent from "./AddEntryComponent";

export default function MoodEntriesComponent(){
    return(
        <SafeAreaView>    
            <Text style={moodStyle.entriesHeading}>Mood Entries</Text>
            <PreviousEntries/>
    

        </SafeAreaView>
    )
}

function PreviousEntries(){
    return(
        <ScrollView persistentScrollbar style={moodStyle.moodContainer} contentContainerStyle={moodStyle.contentStyle}>
            <AddEntryComponent/>
        </ScrollView>
    )
}

const moodStyle = StyleSheet.create({
    entriesHeading: {
        color:'#000000',
        fontWeight:'semibold',
        fontSize: 30,
        paddingTop: 40,
        paddingBottom: 25,
        paddingLeft: 15,
        backgroundColor: '#ffffff'
  },
    // grey background
    moodContainer: {
        backgroundColor: '#F1F1F1', //'#f3f3f3'
        width: 410,
        height: 600
    },

    contentStyle: {
        alignContent:'center', 
        marginTop: 5,
        height: 80,

    },
})


