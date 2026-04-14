import { ScrollView, StyleSheet, Text, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PreviousEntryComponent from "../../components/moodlog/PreviousEntryComponent";
import AddButton from "../../components/TaskButton";

export default function MoodScreen(){
    const makeEntry = () => {
        Alert.alert("clicked");
    }
    return(
        <SafeAreaView>    
            <Text style={moodStyle.entriesHeading}>Mood Entries</Text>
            <View style={moodStyle.moodContainer}>
                <PreviousEntryComponent/>
                <View style={moodStyle.button}><AddButton label="Add a new entry" route=".././moods/createMood"/></View>
            </View>
        </SafeAreaView>
    )
}

const moodStyle = StyleSheet.create({
    entriesHeading: {
        color:'#000000',
        fontWeight:'semibold',
        fontSize: 30,
        paddingTop: 20,
        paddingBottom: 25,
        paddingLeft: 15,
        backgroundColor: '#ffffff'
  },
  button: {
    width: 380,
    paddingLeft: 30,
    marginBottom: 10
  },
    // grey background
    moodContainer: {
        backgroundColor: '#dbdbdb', //'#f3f3f3'
        flex: 1,
        columnGap: 0,
        rowGap: 0,
        width: 410,
        minHeight: 660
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
        paddingTop: 15,
        paddingLeft: 80,
        marginLeft: 25,
        marginTop: 20,
        backgroundColor:'#69BCFF',
        color:'#ffffff',
        width: 350,
    },

    contentStyle: {
        alignContent:'center', 
        marginTop: 5,
        height: 80,

    },
})


