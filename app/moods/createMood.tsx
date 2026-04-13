import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, StyleSheet, Pressable } from 'react-native';
import MoodOptions from "../../components/moodlog/MoodOptions";
import AddButton from "../../components/TaskButton";
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { buildInterval, formatDateTime, timestampToDate } from '../../utils/formatTime';
import AddEntryComponent from "../../components/moodlog/AddEntryComponent";




export default function CreateMood() {
    
    type MoodType = {
    id: number;
    name: string;
    }; 
    const [start, setStart] = useState<number | null>(null);
    const [end, setEnd] = useState<number | null>(null);
    const [days, setDays] = useState('0');
    const [hours, setHours] = useState('0');
    const [mins, setMins] = useState('0');

    const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
    return (
        <SafeAreaView style={moodStyle.container}>
            <Text style={moodStyle.moodHeading}>How are you feeling?: {selectedMood ? `Selected: ${selectedMood.name}` : "Please pick a mood"}</Text>
            <MoodOptions selectMood = {setSelectedMood} horizontal={true}/>
            <AddEntryComponent/>
            <View style={moodStyle.button}><AddButton label="Add a new mood" route=".././moods/createMood"/></View>
            <Text style={moodStyle.moodHeading}>When was this?</Text>
            {/* start */}
            <Pressable
                style={({ pressed }) => [moodStyle.timePicker, pressed && moodStyle.pressed]}
                onPress={openStartPicker}
            >
                <Text style={moodStyle.timePickerText}>{start ? formatDateTime(start) : 'Select date & time'}</Text>
            </Pressable>

            {/* end */}
            <Text>End</Text>
            <Pressable
                style={({ pressed }) => [moodStyle.timePicker, pressed && moodStyle.pressed]}
                onPress={openEndPicker}
            >
                <Text style={moodStyle.timePickerText}>{end ? formatDateTime(end) : 'Select date & time'}</Text>
            </Pressable>

        </SafeAreaView>
    );
    function openStartPicker() {
        DateTimePickerAndroid.open({
            value: end ? timestampToDate(end) : new Date(),
            mode: 'date',
            onChange: (event, date) => {
                if (event.type === 'set' && date) {
                    DateTimePickerAndroid.open({
                        value: date,
                        mode: 'time',
                        is24Hour: true,
                        onChange: (timeEvent, finalDate) => {
                            if (timeEvent.type === 'set' && finalDate) {
                                setEnd(finalDate.getTime());
                            }
                        },
                    });
                }
            },
        });
    }

        // Allows user to select end date then time which is stored as a unix time stamp
    function openEndPicker() {
        DateTimePickerAndroid.open({
            value: end ? timestampToDate(end) : new Date(),
            mode: 'date',
            onChange: (event, date) => {
                if (event.type === 'set' && date) {
                    DateTimePickerAndroid.open({
                        value: date,
                        mode: 'time',
                        is24Hour: true,
                        onChange: (timeEvent, finalDate) => {
                            if (timeEvent.type === 'set' && finalDate) {
                                setEnd(finalDate.getTime());
                            }
                        },
                    });
                }
            },
        });
    }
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

