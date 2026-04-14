import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, StyleSheet, Pressable } from 'react-native';
import MoodOptions from "./MoodOptions";
import AddButton from "../../components/TaskButton";
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { buildInterval, formatDateTime, timestampToDate } from '../../utils/formatTime';
import AddEntryComponent from "./AddEntryComponent";
import loadAllData from "./PreviousEntryComponent";

export default function HomeMoodComponent(){
    // type for the mood entry
    type MoodType = {
    id: number;
    name: string;
    }; 
    
    const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
    return(
        <SafeAreaView>           
            <Text style={moodStyle.moodHeading} >
                {/* if selected, then says selected mood */}
                {selectedMood ? `Feeling: ${selectedMood.name}` 
                : 
                "How are you feeling today?"}</Text>
            <MoodOptions selectMood = {setSelectedMood} horizontal={true}/>
            <AddEntryComponent selectMood = {selectedMood}/>
        </SafeAreaView>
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


