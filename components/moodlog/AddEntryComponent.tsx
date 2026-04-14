import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useState } from 'react';
import { Alert,TouchableOpacity,} from 'react-native';
import { initializeLevel} from '../../services/LevelService';
import { createMoodLog, getAllMoodLogs, getAllMoods, getMoodIDByName} from '../../services/MoodService';
import MoodOptions from "./MoodOptions";
import AddButton from "../../components/TaskButton";
import { Href, useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';


type MoodType = {
  id: number;
  name: string;
}; 

export default function AddEntryComponent({selectMood}:{selectMood: MoodType | null}){
  type MoodLogType = {
    id: number;
    moodId: number;
    name: string;
    createdAt: number;
  };

  // reroutes user to mood page each time
  const router = useRouter();

  // db states needed
  const [moodLogs, setMoodLogs] = useState<MoodLogType[]>([]);
  const [moods, setMoods] = useState<MoodType[]>([]);  
  const [moodLogInput, setMoodLogInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  

  const db = useSQLiteContext();

  // load data
  const loadAllData = async () => {
    const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
    const allMoods = (await getAllMoods(db)) as MoodType[];

    setMoodLogs(allMoodLogs);
    setMoods(allMoods);
  };

  // loading data
  useFocusEffect(
    useCallback(() => {
      const initAndLoadData = async () => {
        try {
          await initializeLevel(db);
          await loadAllData();
        } 
        catch (err) {
          setError(err instanceof Error ? err.message : 'Unknown error occurred');
        } 
        finally {
          setLoading(false);
        }
      };
    initAndLoadData();
    }, [db])
  );


  // When the add button is pressed, it should update the db
  const handleAddMoodLog = async () => {
    // nothing selected
    if (selectMood===null) {
      Alert.alert('Please choose a mood');
      return;
    }

    //selected, so attempts to add to the db
    try {
      const moodResult = await getMoodIDByName(db, selectMood.name);
      if (!moodResult) {
        Alert.alert('Mood does not exist, add it first');
        return;
      }

      await createMoodLog(db, moodResult.id);
      await loadAllData();
      setMoodLogInput('');
      setError(null);
      
      // send back to mood page
      router.push(".././mood");
      return;

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add mood');
    }
  }
    
  return(
      <View >
        <TouchableOpacity
              style={styles.addBtn}
                onPress={async () => {await handleAddMoodLog(); }}>
                <Text style={styles.addBtnText}>Add Mood</Text>
          </TouchableOpacity>
      </View>

  )
}



const styles = StyleSheet.create({
  pressed: {
        opacity: 0.7,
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
});
