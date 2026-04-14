import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { initializeLevel } from '../../services/LevelService';
import { getAllMoodLogs, getAllMoods } from '../../services/MoodService';
import HomeMoodButton from "../HomeMoodButton";


// displays previous entries
export default function PreviousEntryComponent(){
    type MoodLogType = {
    id: number;
    moodId: number;
    name: string;
    createdAt: number;
    };

    type MoodType = {
        id: number;
        name: string;
        createdAt: number;
    };  
    

    // db
    const [moodLogs, setMoodLogs] = useState<MoodLogType[]>([]);
    const [moods, setMoods] = useState<MoodType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    

    const db = useSQLiteContext();

    useFocusEffect(
      useCallback(() => {
        async function loadAllData() {
          const allMoods = (await getAllMoods(db)) as MoodType[];
          const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
      
          setMoods(allMoods);
          setMoodLogs(allMoodLogs);
        };

        async function initAndLoadData() {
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
    
    return(
        <View style={styles.container}>
            <Text style={styles.subtitle}>Mood Logs ({moodLogs.length})</Text>

            {/* list of previous mood entries */}
            <ScrollView persistentScrollbar >
                {moodLogs.length === 0 ? (
                    <Text style={styles.emptyText}>No mood logs found</Text>
                        ) : (
                            moodLogs.map((log) => (
                              <View key={log.id} style={styles.row}>
                                  <HomeMoodButton mood={log.name} width={320} 
                                  date={"Logged: "+new Date(log.createdAt).toLocaleString()}/>
                              </View>
                        ))
                )}
            </ScrollView> 
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height:'100%',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 5,
    },
    addEntryText: {
        fontSize: 25,
    },

  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    fontStyle: 'italic',
    opacity: 0.6,
  },
})

