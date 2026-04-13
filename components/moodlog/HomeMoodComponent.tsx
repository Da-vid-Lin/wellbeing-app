import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HomeMoodButton from "../HomeMoodButton";

export default function HomeMoodComponent(){
    return(
        <SafeAreaView>           
            <Text style={moodStyle.moodHeading} >How are you feeling today?</Text>
            <PresetMoods/>
        </SafeAreaView>
    )
}

function PresetMoods(){
    return(
        <ScrollView horizontal persistentScrollbar style={moodStyle.moodContainer} contentContainerStyle={moodStyle.contentStyle}>
            <HomeMoodButton mood={"Happy"} width={70}/>
            <HomeMoodButton mood={"upset"} width={70}/>
            <HomeMoodButton mood={"angry"} width={70}/>
            <HomeMoodButton mood={"bored"} width={70}/>
            <HomeMoodButton mood={"tired"} width={70}/>
        </ScrollView>
    )
}

const moodStyle = StyleSheet.create({
    // grey background
    moodContainer: {
        backgroundColor: '#f3f3f3', //'#f3f3f3'
        borderRadius:13,
        padding: 5,
        paddingBottom: 0,
        marginLeft: 10,
        marginRight: 5,
        flex:0,
    },

    contentStyle: {
        alignContent:'center', 
        marginTop: 5,
        height: 80,

    },

    moodHeading: {
        color:'#000000',
        fontWeight:'semibold',
        fontSize: 17,
        marginTop: 10,
        marginBottom: 9,
        marginLeft: 13,
  }
})


