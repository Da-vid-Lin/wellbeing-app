import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, TextInput, Alert } from "react-native";
import { getAllMoodLogs, getAllMoods, getMoodIDByNameCreateOtherwise} from '../../services/MoodService';
import HomeMoodButton from "../HomeMoodButton";

type moodProps = {
    horizontal : boolean;
    selectMood: (mood:MoodType)=>void

};

type MoodType = {
    id: number;
    name: string;
}; 

// displays all the moods the user can select
export default function MoodOptions({ horizontal, selectMood}: moodProps){
    type MoodLogType = {
    id: number;
    moodId: number;
    name: string;
    createdAt: number;
    };


    // DB variables
    const [moodLogs, setMoodLogs] = useState<MoodLogType[]>([]);
    const [moods, setMoods] = useState<MoodType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [moodInput, setMoodInput] = useState('');
    

    const db = useSQLiteContext();
    
    // for loading data
    const loadAllData = async () => {
        
        const allMoods = (await getAllMoods(db)) as MoodType[];
        const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
                
            setMoods(allMoods);
        setMoodLogs(allMoodLogs);
    };

    // loading
    useFocusEffect(
      useCallback(() => {

        // loading data
        const loadAllData = async () => {
            const allMoods = (await getAllMoods(db)) as MoodType[];
            const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
        
            setMoods(allMoods);
            setMoodLogs(allMoodLogs);

            //should reload each time
            setLoading(true);
        };
        const initAndLoadData = async () => {
            try {
                await loadAllData();
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error occurred');
            } finally {
                setLoading(false);
            }
        };

        initAndLoadData();
    }, [db])
    );

    const handleAddMood = async () => {
          if (!moodInput.trim()) {
            Alert.alert('Please enter a mood name');
            return;
          }
    
          try {
            // makes a new entry using the user's input (lowercase for consistency)
            await getMoodIDByNameCreateOtherwise(db, moodInput.trim().toLowerCase());
            setMoodInput('');
            setError(null);
    
            // refreshes db
            await loadAllData();
          // error
          } 
          catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add mood');
          }
        };
    
    // sizing if vertical or horizontal
    let height = 550;
    if (horizontal){
        height = 100
    }

    // changes size depending on orientation
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            alignItems:'center',
            minHeight: height,
        },
        addBtn: {
            backgroundColor: '#1B5E8B',
            borderRadius: 10,
            paddingVertical: 12,
            alignItems: 'center',
            marginTop: 8,
        },
        addBtnText: {
            color: '#FFFFFF',
            fontWeight: '700',
            fontSize: 15,
        },
        input: {
            backgroundColor: '#fff',
            borderRadius: 6,
            paddingHorizontal: 12,
            paddingVertical: 10,
            fontSize: 14,
            borderWidth: 1,
            borderColor: '#ddd',
        },
    })
    
    return(
        <View style={styles.container}>
            {/* if its meant to be horizontal (home page) */}
            {horizontal ? (
                <ScrollView horizontal persistentScrollbar style={horizontalStyle.section}>
                    {moods.length === 0 ? (
                    <Text style={horizontalStyle.emptyText}>Error</Text>
                    ) : (
                    // each entry
                        moods.map((mood) => (
                            <TouchableOpacity key={mood.id} onPress={() => selectMood(mood)} style={horizontalStyle.card}>
                                <HomeMoodButton mood={mood.name} width={100} date={""}/>
                            </TouchableOpacity>
                ))
                )}
            </ScrollView>
            ) : (
                <>
                <View style={verticalStyle.section}>
                    {/* user's mood input */}
                        <TextInput
                            style={styles.input}
                            placeholder="Enter a new custom mood"
                            value={moodInput}
                            onChangeText={setMoodInput}
                            placeholderTextColor="#999"
                          />
                
                          {/* button to sumbit their mood */}
                          <TouchableOpacity
                            style={styles.addBtn}
                            onPress={handleAddMood}>
                            <Text style={styles.addBtnText}>+ Add Custom Mood</Text>
                          </TouchableOpacity>
                        </View>
                
                {/* vertical (mood page, create mood page)*/}
                <ScrollView persistentScrollbar style={verticalStyle.section}>
                    {moods.length === 0 ? (
                    <Text style={verticalStyle.emptyText}>Error</Text>
                    ) : (
                    // entries
                    moods.map((mood) => (
                        <TouchableOpacity key={mood.id} style={verticalStyle.card} onPress={() => selectMood(mood)}>
                            <HomeMoodButton mood={mood.name} width={300} date={""}/>
                        </TouchableOpacity>
                    ))
                    )}
                </ScrollView>
                </>
            )}

        </View>

        
    )

}


const verticalStyle = StyleSheet.create({
    section: {
        margin:10,
        width:'100%',
    },

    emptyText: {
        fontSize: 14,
        fontStyle: 'italic',
        opacity: 0.6,
    },

    label: {
        fontSize: 16,
        color: '#080808',
        fontWeight: '600',
    },

  card: {
    borderRadius: 8,
    marginBottom: 8,
  },
})


const horizontalStyle = StyleSheet.create({
    section: {
        flex:1,

    },

    emptyText: {
    fontSize: 14,
    fontStyle: 'italic',
    opacity: 0.6,
  },
  card: {
    borderRadius: 8,
  },

})
