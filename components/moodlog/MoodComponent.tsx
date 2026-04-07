import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HomeMoodButton from "../HomeMoodButton";

export default function MoodComponent(){
    return(
        <SafeAreaView>
                            
            <Text style={moodStyle.moodHeading}>How are you feeling today?</Text>
            <PresetMoods/>
    

        </SafeAreaView>
    )
}

function PresetMoods(){
    return(
        <ScrollView horizontal persistentScrollbar style={moodStyle.moodContainer} contentContainerStyle={moodStyle.contentStyle}>
            <HomeMoodButton icon="smile" color="#c66000a3" bgcolor="#ffe8a5"/>
            <HomeMoodButton icon="frown" color="#4e50cebb" bgcolor="#b5c5ff"/>
            <HomeMoodButton icon="angry" color="#a32e2ebb" bgcolor="rgb(255, 140, 122)"/>
            <HomeMoodButton icon="meh" color="#7c7c98bb" bgcolor="#cfd2e8"/>
            <HomeMoodButton icon="tired" color="#477892bb" bgcolor="#bef6ff"/>
        </ScrollView>
    )
}

const moodStyle = StyleSheet.create({
    // grey background
    moodContainer: {
        backgroundColor: '#f3f3f3',
        borderRadius:13,
        height: 110,
        width: 380,
        marginLeft: 10,
        marginRight: 5,
        flex:0,
    },

    contentStyle: {
        alignContent:'center', 
        marginTop: 15,
        marginLeft: 5,
        marginRight: 5,
        height: 73,

    },

    moodHeading: {
        color:'#04040f',
        fontWeight:'semibold',
        fontSize: 17,
        marginBottom: 9,
        marginLeft: 13,
  }
})


