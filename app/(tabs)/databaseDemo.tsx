import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { initializeDatabase } from '../../services/createDatabase';
import { createMoodLog, getAllMoodLogs, createMood, getAllMoods } from '../../services/mood';
import * as SQLite from 'expo-sqlite';

type MoodLogType = {
  id: number;
  moodId: number;
  name: string;
  createdAt: number;
};

export default function DatabaseDemo() {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [moods, setMoods] = useState<MoodLogType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [moodInput, setMoodInput] = useState<string>('');

  useEffect(() => {
    const initAndLoadData = async () => {
      try {
        // Initialize database
        const database = await initializeDatabase();
        setDb(database);

        // Get all mood logs
        const allMoodLogs = await getAllMoodLogs(database);
        setMoods(allMoodLogs);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    initAndLoadData();
  }, []);

  const handleAddMood = async () => {
    if (!moodInput.trim() || !db) {
      setError('Please enter a mood name');
      return;
    }

    try {
      // Get or create mood by name
      const moodId = await getMoodIDByNameCreateOtherwise(db, moodInput.trim());

      // Add a new mood log entry
      await createMoodLog(db, moodId);

      // Refresh mood logs
      const allMoodLogs = await getAllMoodLogs(db);
      setMoods(allMoodLogs);

      // Clear input
      setMoodInput('');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add mood');
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Database Demo</Text>

      {/* Input Section */}
      <View style={styles.inputSection}>
        <TextInput
          style={styles.input}
          placeholder="Enter mood name (e.g., Happy, Sad, Anxious)"
          value={moodInput}
          onChangeText={setMoodInput}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddMood}>
          <Text style={styles.addButtonText}>Add Mood</Text>
        </TouchableOpacity>
      </View>

      {/* Mood Logs Section */}
      <Text style={styles.subtitle}>All Mood Logs ({moods.length})</Text>

      {moods.length === 0 ? (
        <Text style={styles.emptyText}>No moods found</Text>
      ) : (
        moods.map((mood) => (
          <View key={mood.id} style={styles.moodCard}>
            <Text style={styles.moodText}>{mood.name}</Text>
            <Text style={styles.dateText}>
              {new Date(mood.createdAt).toLocaleString()}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#555',
  },
  moodCard: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  moodText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: 14,
    color: '#d32f2f',
  },
});
