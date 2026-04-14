import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, StyleSheet, Pressable } from 'react-native';
import MoodOptions from "../../components/moodlog/MoodOptions";
import AddButton from "../../components/TaskButton";
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { buildInterval, formatDateTime, timestampToDate } from '../../utils/formatTime';
import AddEntryComponent from "../../components/moodlog/AddEntryComponent";

// type moodProps = {
//     horizontal : boolean;
//     setSelectedMood: (mood:MoodType)=>void;
//     selectedMood: {selectMood: MoodType | null}

// };

// type MoodType = {
//     id: number;
//     name: string;
// }; 

// export default function AddMoodComponent({ horizontal, setSelectedMood, selectedMood}: moodProps) {
//     return (
//         <SafeAreaView>
//             <MoodOptions selectMood = {setSelectedMood} horizontal={horizontal}/>
//             <AddEntryComponent selectMood = {selectedMood}/>
//         </SafeAreaView>
//     )
// }