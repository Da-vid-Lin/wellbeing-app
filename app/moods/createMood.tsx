import { Text, View, StyleSheet } from 'react-native';
import MoodOptions from "../../components/moodlog/MoodOptions";
import { useState } from 'react';
import AddEntryComponent from "../../components/moodlog/AddEntryComponent";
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

            <Text style={styles.emptyText}>{selectedMood ? `Selected: ${selectedMood.name}` : "Please pick a mood"}</Text>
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
        fontSize: 21,
        fontWeight: '700',
        color: '#1B5E8B',
    },
    pressed: {
        opacity: 0.7,
    },
    
    emptyText: {  
        fontSize: 14,
        fontStyle: 'italic',
        opacity: 0.6,
        textAlign:'center'
    },
})

