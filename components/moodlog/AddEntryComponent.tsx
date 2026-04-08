import { ScrollView, StyleSheet, Text, Image, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddEntryComponent(){
    return(
        <SafeAreaView style={moodStyle.Container}>
            <View style={moodStyle.entriesHeading}>
                <Text style={moodStyle.addEntryText}>Log a new entry</Text>
                <img src={require("./AddButton.png")} style={moodStyle.imgStyle}/>
            </View>
            <View style={moodStyle.entriesContainer}>
                <button style={moodStyle.entry}>ljkhg</button>
                <button style={moodStyle.entry}>ljkhg</button>
                <button style={moodStyle.entry}>ljkhg</button>
                <button style={moodStyle.entry}>ljkhg</button>
                <button style={moodStyle.entry}>ljkhg</button>
                <button style={moodStyle.entry}>ljkhg</button>
                <button style={moodStyle.entry}>ljkhg</button>
                <button style={moodStyle.entry}>ljkhg</button>
            </View>
        </SafeAreaView>
    )
}

const moodStyle = StyleSheet.create({
    Container: {
        paddingLeft: 30,
        rowGap: 10,
        flex: 1,
    },
    entriesHeading: {
        flex: 1,
        flexDirection: 'row',
        padding: 20,
        paddingLeft: 0,
        columnGap: 100,
    },
    imgStyle: {
        width: 50,
        height: 50,
    },

    addEntryText: {
        fontSize: 25,
    },

    entriesContainer: {
        marginTop: 10,
        flex: 0,
    },

    entry :{
        backgroundColor: '#a3a3a3',
        width: 337,
        padding: 10,
        fontSize: 19,
        marginBottom: 5,
        outline: 'none'

    }
})