import { useFocusEffect } from '@react-navigation/native';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable, TouchableOpacity, Modal, Alert } from "react-native";
import { initializeLevel } from '../../services/LevelService';
import { getAllMoodLogs, getAllMoods, deleteMoodLog } from '../../services/MoodService';
import HomeMoodButton from "../HomeMoodButton";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';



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
    const [delMood, setDelMood] = useState<MoodType | null>(null);
    const [moodInput, setMoodInput] = useState('');
    const [visibility, setVisible] = useState(false);

    // sets whether delete pop up is visible or not
    const ToggleVisible = () =>{
        setVisible(visibility=>!visibility);
        Alert.alert("hi");
    }
    

    const db = useSQLiteContext();

    // refreshes and loads data from the db
    async function loadAllData() {
    const allMoods = (await getAllMoods(db)) as MoodType[];
    const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];

    setMoods(allMoods);
    setMoodLogs(allMoodLogs);
    };

    useFocusEffect(
      useCallback(() => {
        // called here to ensure its up to date
        loadAllData();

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
    

    // deleting a mood entry from the db
    const handleDeleteMoodLog = async () => {
    try {
        if (!delMood){}
        else{
            await deleteMoodLog(db,delMood.id);
            await loadAllData();
            setMoodInput('');
            setError(null);
        }
    } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to add mood');
    }
    }
    
    return(
        <View style={styles.container}>
            <Text style={styles.subtitle}>Mood Logs ({moodLogs.length})</Text>
            
            {/* list of previous mood entries */}
            <ScrollView persistentScrollbar >
                {moodLogs.length === 0 ? (
                    <View>
                        <Text style={styles.emptyText}>No mood logs found</Text>
                    </View>
                        ) : (
                            // get data for each entry
                            moodLogs.map((log) => (
                            <View key={log.id}>

                                {/* if pressed, can be deleted */}
                                <TouchableOpacity  style={styles.row} onPress={() => {setDelMood(log); setVisible(true)}}>
                                    <HomeMoodButton mood={log.name} width={320} 
                                    date={"Logged: "+new Date(log.createdAt).toLocaleString()}/>
                                </TouchableOpacity>

                                {/* pop up to delete entry */}
                                <Modal visible={visibility} transparent={true} animationType={"fade"} onRequestClose={() => setVisible(false)}>
                                    <View style={styles.popUpContainer}>
                                        <View style={styles.popUpContentsContainer}>
                                            {/* information about the mood entry */}
                                            <Text style={{fontSize: 20,fontWeight: '700', paddingBottom: '5%'}}>Delete following entry?</Text>

                                            {/* ensuring delMood isnt null */}
                                            {delMood ? (
                                            <View style={{alignItems:"start"}}>
                                                <Text style={{fontSize:17, fontWeight: '500'}}>mood: {delMood.name}</Text>
                                                <Text style={{color:'#4a4a4a'}}>created at: {new Date(delMood.createdAt).toLocaleString()}</Text>
                                            </View>
                                            ) :<Text>Error</Text>}

                                            {/* buttons */}
                                            <View style={styles.buttonContainer}>  

                                                {/* close button */}
                                                <TouchableOpacity  onPress={() => setVisible(false)}
                                                style={styles.cancelButton}>
                                                    <FontAwesome6 name={"x"} size={20} color={'#ffffff'}></FontAwesome6> 
                                                    <Text style={{color: '#ffffff',fontSize:16,fontWeight: '700',}}>Close</Text>
                                                </TouchableOpacity>

                                                {/* Delete button */}
                                                <TouchableOpacity onPress={ async () => {await handleDeleteMoodLog(); setVisible(false)}} 
                                                style={styles.deleteButton}>
                                                    <FontAwesome6 name={"trash-can"} size={20} color={'#843937'}></FontAwesome6> 
                                                    <Text style={{fontWeight: '600'}}>Delete</Text>
                                                </TouchableOpacity>
                                                
                                            </View>
                                        </View>
                                    </View>
                                </Modal>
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

    popUpContainer: {
        flex: 0, 
        justifyContent:"center", 
        alignItems:"center", 
        borderRadius: 10, 
        gap: '5%'
    },

    popUpContentsContainer: { 
        flex: 0, 
        width:"80%", 
        height:"50%", 
        backgroundColor: "#ededed", 
        borderRadius: 10,
        justifyContent:"center", 
        alignItems:"center"
    },

    deleteButton: {
        backgroundColor: '#ff7873',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 20,
        alignItems: 'center',
        marginTop: 8
    },
    
    cancelButton: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 8,
    },

    buttonContainer: {
        flex: 0, 
        flexDirection:"row", 
        gap: '3%', 
        paddingTop: '5%'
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

