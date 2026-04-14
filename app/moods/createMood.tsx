import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, StyleSheet, Pressable } from 'react-native';
import MoodOptions from "../../components/moodlog/MoodOptions";
import AddButton from "../../components/TaskButton";
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { buildInterval, formatDateTime, timestampToDate } from '../../utils/formatTime';
import AddEntryComponent from "../../components/moodlog/AddEntryComponent";
import CustomMoodComponent from "../../components/moodlog/CustomMoodComponent";




export default function CreateMood() {
    
    type MoodType = {
    id: number;
    name: string;
    }; 

    const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
    return (
        <SafeAreaView style={moodStyle.container}>
            <Text style={moodStyle.moodHeading}>How are you feeling?</Text>
            <Text>{selectedMood ? `Selected: ${selectedMood.name}` : "Please pick a mood"}</Text>

            {/* displays possible preset moods */}
            <MoodOptions selectMood = {setSelectedMood} horizontal={false}/>

            {/* user can add their own mood */}
            <CustomMoodComponent selectMood = {selectedMood}/>

            {/* submit button */}
            <AddEntryComponent selectMood = {selectedMood}/>
        </SafeAreaView>
    );
}


const moodStyle = StyleSheet.create({ 
    container:{
        marginLeft: 10
    },
    
    button: {
    width: 380,
    marginTop: 30
  },
    moodHeading: {
        color:'#000000',
        fontWeight:'semibold',
        fontSize: 25,
        marginTop: 25,
        marginBottom: 15,
  },
      // Time picker button
    timePicker: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#D0DDE8',
    },
    timePickerText: {
        fontSize: 15,
        color: '#1A2B3C',
    },
    pressed: {
        opacity: 0.7,
    },
})

