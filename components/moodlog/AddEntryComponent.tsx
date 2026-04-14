import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, TextInput, TouchableOpacity,} from 'react-native';
import { getLevelData, initializeLevel, setLevel, setXp, } from '../../services/LevelService';
import { createMoodLog, getAllMoodLogs, getAllMoods, getMoodIDByName} from '../../services/MoodService';
import MoodOptions from "./MoodOptions";
import AddButton from "../../components/TaskButton";
import { Href, useRouter } from 'expo-router';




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

    // db 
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
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to add mood');
      }
    }
    
    return(
        <SafeAreaView style={moodStyle.Container}>
            <View style={styles.section}>
            <TouchableOpacity
                style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]} onPress={async () => {await handleAddMoodLog(); await displayLoadAllData(); router.push(".././mood");}}>
                <Text style={styles.buttonText}>Add Mood</Text>
            </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

const moodStyle = StyleSheet.create({
    Container: {
        paddingLeft: 30,
        rowGap: 10,
        flex: 1,
        minHeight: 600,
    },
    entriesHeading: {
        flex: 1,
        flexDirection: 'row',
        padding: 20,
        paddingLeft: 0,
        columnGap: 100,
    },
    imgStyle: {
        width: 50,
        height: 50,
    },

    entryContainer: {
        width: 350,
        height: 540
    },
    addEntryText: {
        fontSize: 25,
    },

    entriesContainer: {
        marginTop: 10,
        flex: 0,
        height: 100,
        width: 350,

    },

    entry :{
        width: 337,
        height: 100,

    }
})


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    color: '#080808',
    fontWeight: '600',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryText: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.6,
  },
  emptyText: {
    fontSize: 14,
    fontStyle: 'italic',
    opacity: 0.6,
  },
  errorText: {
    fontSize: 14,
    marginBottom: 12,
    fontWeight: '600',
    color: '#b00020',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#69BCFF',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
    flexWrap: 'wrap',
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    minWidth: 90,
  },
  buttonPrimary: {
    backgroundColor: '#000',
  },
  buttonSecondary: {
    backgroundColor: '#333',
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
