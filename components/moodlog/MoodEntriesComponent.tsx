import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PreviousEntryComponent from "./PreviousEntryComponent";

export default function MoodEntriesComponent(){
    return(
        <SafeAreaView>    
            <Text style={moodStyle.entriesHeading}>Mood Entries</Text>
            <View style={moodStyle.moodContainer}>
                <View style={moodStyle.AddContainer}>
                    <Text style={moodStyle.addEntryText}>Log a new entry</Text>
                    {/* <img src={require("./AddButton.png")} style={moodStyle.imgStyle}/> */}
                </View>
                <PreviousEntries/>
            </View>



        </SafeAreaView>
    )
}

function PreviousEntries(){
    return(
        <ScrollView persistentScrollbar style={moodStyle.entryContainer} contentContainerStyle={moodStyle.contentStyle}>
            <PreviousEntryComponent/>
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
        backgroundColor: '#dbdbdb', //'#f3f3f3'
        flex: 1,
        columnGap: 0,
        rowGap: 0,
        width: 410,
        minHeight: 600
    },

    entryContainer: {
        width: 410,
        height: 300
    },

    AddContainer: {
        flex: 1,
        flexDirection: 'row',
        columnGap: 120,
        maxHeight: 80
    },

        imgStyle: {
        width: 50,
        height: 50,
    },

    addEntryText: {
        fontSize: 25,
        paddingTop: 30,
        paddingLeft: 30,
    },

    contentStyle: {
        alignContent:'center', 
        marginTop: 5,
        height: 80,

    },
})


