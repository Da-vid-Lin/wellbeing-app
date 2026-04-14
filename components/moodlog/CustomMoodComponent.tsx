import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useRouter } from 'expo-router';
import { getAllMoodLogs, getMoodIDByNameCreateOtherwise } from '../../services/MoodService';

type MoodType = {
id: number;
name: string;
}; 

// add button to add a new mood type
export default function CustomMoodComponent(){
  type MoodLogType = {
    id: number;
    moodId: number;
    name: string;
    createdAt: number;
  };

  // for rerouting user to the mood page
  const router = useRouter();
  // states for the db
  const [moodLogs, setMoodLogs] = useState<MoodLogType[]>([]);
  const [moods, setMoods] = useState<MoodType[]>([]);  
  const [moodInput, setMoodInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const db = useSQLiteContext();

  // for loading data
  const loadAllData = async () => {
    const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
    setMoodLogs(allMoodLogs);
  };


  // refreshes each time db changes
  useFocusEffect(
    useCallback(() => {
      // loading data from the db
      const loadAllData = async () => {
        const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
        setMoodLogs(allMoodLogs);
      };

      const initAndLoadData = async () => {
        try {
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
    
      // Run on add mood button, validates input and calls database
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
    
    return(
      <View>
        <View>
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
            <Text style={styles.addBtnText}>Add Custom Mood</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ff0000',
    marginBottom: 2
  },
  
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
  
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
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
});
