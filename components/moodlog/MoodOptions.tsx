import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { initializeLevel } from '../../services/LevelService';
import { getAllMoodLogs, getAllMoods } from '../../services/MoodService';
import HomeMoodButton from "../HomeMoodButton";

type moodProps = {
    horizontal : boolean;
    selectMood: (mood:MoodType)=>void

};

type MoodType = {
    id: number;
    name: string;
}; 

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
    

    const db = useSQLiteContext();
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
                await initializeLevel(db);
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
    
    // sizing if vertical or horizontal
    let height = 400;
    if (horizontal){
        height = 100
    }

    // changes size depending on orientation
    const styles = StyleSheet.create({
        container: {
            rowGap: 5,
            flex: 1,
            alignItems:'center',
            minHeight: height,
            marginHorizontal:10,
        },
    })
    
    return(
        <View style={styles.container}>
            {/* if its meant to be horizontal (home page */}
            {horizontal ? (
                <ScrollView horizontal persistentScrollbar  style={horizontalStyle.section}>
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

                // vertical (mood page, create mood page)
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
