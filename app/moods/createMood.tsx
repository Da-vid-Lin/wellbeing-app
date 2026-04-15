import { Text, View, StyleSheet } from 'react-native';
import MoodOptions from "../../components/moodlog/MoodOptions";
import { useState } from 'react';
import AddEntryComponent from "../../components/moodlog/AddEntryComponent";
import CustomMoodComponent from "../../components/moodlog/CustomMoodComponent";
import { Stack } from "expo-router";

// page for logging new mood
export default function CreateMood() {
    
    type MoodType = {
    id: number;
    name: string;
    }; 

    const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
    return (
        <>
        <Stack.Screen options={{title:"Create Mood Log"}}/>
        <View style={styles.container}>
            <Text style={styles.moodHeading}>How are you feeling?</Text>
            


            {/* user can add their own mood <CustomMoodComponent/>*/}
            

            {/* displays possible preset moods */}
            <MoodOptions selectMood = {setSelectedMood} horizontal={false}/>

            <Text>{selectedMood ? `Selected: ${selectedMood.name}` : "Please pick a mood"}</Text>
            {/* submit button */}
            <AddEntryComponent selectMood = {selectedMood}/>
        </View>
        </>
    );
}


const styles = StyleSheet.create({ 
    container:{
        padding:10
    },
    
    button: {
        width: 380,
        marginTop: 30
    },
    moodHeading: {
        color:'#000000',
        fontWeight:'semibold',
        fontSize: 25,
        marginBottom: 10,
    },
    pressed: {
        opacity: 0.7,
    },
})

