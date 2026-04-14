import { ScrollView, StyleSheet, Text, View, Pressable, ActivityIndicator, Alert, TextInput, TouchableOpacity,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { getLevelData, initializeLevel, setLevel, setXp, } from '../../services/LevelService';
import { createMoodLog, getAllMoodLogs, getMoodIDByNameCreateOtherwise, getAllMoods, } from '../../services/MoodService';
import { createTask, deleteTask, getAllTasks, markTask, updateTask, } from '../../services/TaskService';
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

    // loading data
    const loadAllData = async () => {
        const allMoods = (await getAllMoods(db)) as MoodType[];
        const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
    
        setMoods(allMoods);
        setMoodLogs(allMoodLogs);
        //should reload each time
        setLoading(true);
    };

    

    // loading
    useEffect(() => {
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
    }, [db]);

    // sizing if vertical or horizontal
    var height = 400;
    if (horizontal){
        height = 100
    }

    // changes size depending on orientation
    const moodStyle = StyleSheet.create({
    Container: {
        paddingLeft: 30,
        rowGap: 5,
        flex: 1,
        minHeight: height,
    },
})
    
    return(
        <SafeAreaView style={moodStyle.Container}>
            {/* if its meant to be horizontal (home page */}
            {horizontal ? (
                <ScrollView horizontal persistentScrollbar  style={horizontalStyle.section}>
                {moods.length === 0 ? (
                <Text style={horizontalStyle.emptyText}>Error</Text>
                ) : (
                    // each entry
                    moods.map((mood) => (
                            <TouchableOpacity key={mood.id} onPress={() => selectMood(mood)}>
                                <HomeMoodButton mood={mood.name} width={75}/>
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
                            <HomeMoodButton mood={mood.name} width={300}/>
                        </TouchableOpacity>
                    ))
                    )}
                </ScrollView>
            )}

        </SafeAreaView>

        
    )

}




const verticalStyle = StyleSheet.create({
    section: {
        height: 300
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
    height: 100,
  },

    emptyText: {
    fontSize: 14,
    fontStyle: 'italic',
    opacity: 0.6,
  },

})


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#f5f5f5',
//   },
//   centerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 16,
//   },
//   subtitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 12,
//   },

//   value: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   secondaryText: {
//     fontSize: 12,
//     marginTop: 4,
//     opacity: 0.6,
//   },

//   errorText: {
//     fontSize: 14,
//     marginBottom: 12,
//     fontWeight: '600',
//     color: '#b00020',
//   },

//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   buttonGroup: {
//     flexDirection: 'row',
//     gap: 12,
//     marginTop: 12,
//     flexWrap: 'wrap',
//   },
//   button: {
//     flex: 1,
//     padding: 12,
//     borderRadius: 6,
//     alignItems: 'center',
//     minWidth: 90,
//   },
//   buttonPrimary: {
//     backgroundColor: '#000',
//   },
//   buttonSecondary: {
//     backgroundColor: '#333',
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: 14,
//   },
//   input: {
//     backgroundColor: '#fff',
//     borderRadius: 6,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 14,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
// });
