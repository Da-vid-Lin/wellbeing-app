import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native';
import { getLevelData, initializeLevel, setLevel, setXp, } from '../../services/LevelService';
import { createMoodLog, getAllMoodLogs, getMoodIDByNameCreateOtherwise, getAllMoods, deleteAllMoods, deleteAllMoodLogs, getMoodIDByName } from '../../services/MoodService';
import { createTask, deleteTask, getAllTasks, markTask, updateTask, } from '../../services/TaskService';

type MoodType = {
  id: number;
  name: string;
  createdAt: number;
};

type MoodLogType = {
  id: number;
  moodId: number;
  name: string;
  createdAt: number;
};

type LevelDataType = {
  id: number;
  level: number;
  xp: number;
  createdAt: number;
};

type TaskType = {
  id: number;
  name: string;
  description: string | null;
  completionDate: number | null;
  marked: number;
  createdAt: number;
};

export default function DatabaseDemo() {
  const db = useSQLiteContext();
  const [moods, setMoods] = useState<MoodType[]>([]);
  const [moodLogs, setMoodLogs] = useState<MoodLogType[]>([]);
  const [levelData, setLevelData] = useState<LevelDataType | null>(null);
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [moodInput, setMoodInput] = useState('');
  const [moodLogInput, setMoodLogInput] = useState('');
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editingTaskName, setEditingTaskName] = useState('');
  const [editingTaskDescription, setEditingTaskDescription] = useState('');
  const [editingTaskCompletionDate, setEditingTaskCompletionDate] =
    useState('');

  const loadAllData = async () => {
    const allMoods = (await getAllMoods(db)) as MoodType[];
    const allMoodLogs = (await getAllMoodLogs(db)) as MoodLogType[];
    const level = (await getLevelData(db)) as LevelDataType;
    const allTasks = (await getAllTasks(db)) as TaskType[];

    setMoods(allMoods);
    setMoodLogs(allMoodLogs);
    setLevelData(level);
    setTasks(allTasks);
  };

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

  // ============================================================
  // Mood
  // ============================================================

  // Run on add mood button, validates input and calls database
  const handleAddMood = async () => {
    if (!moodInput.trim()) {
      Alert.alert('Please enter a mood name');
      return;
    }

    try {
      const moodResult = await getMoodIDByNameCreateOtherwise(
        db,
        moodInput.trim()
      );
      await createMoodLog(db, moodResult.id);
      await loadAllData();
      setMoodInput('');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add mood');
    }
  };

  // Run on add mood log button, valdiates mood and calls database
  const handleAddMoodLog = async () => {
    if (!moodLogInput.trim()) {
      Alert.alert('Please enter a mood name');
      return;
    }

    try {
      const moodResult = await getMoodIDByName(db, moodLogInput.trim());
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

  // Run on delete moods button, calls delete all moods
  const handleDeleteMoods = async () => {
    try {
      await deleteAllMoods(db);
      await loadAllData();
      setMoodInput('');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add mood');
    }
  }

  // Run on delete mood logs button, calls delete all mood logs
  const handleDeleteMoodLogs = async () => {
    try {
      await deleteAllMoodLogs(db);
      await loadAllData();
      setMoodInput('');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add mood');
    }
  }

  // ============================================================
  // Level and XP
  // ============================================================

  const handleIncreaseLevel = async () => {
    if (!levelData) return;
    try {
      await setLevel(db, levelData.level + 1);
      const updatedLevel = (await getLevelData(db)) as LevelDataType;
      setLevelData(updatedLevel);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to increase level');
    }
  };

  const handleIncreaseXp = async () => {
    if (!levelData) return;
    try {
      await setXp(db, levelData.xp + 10);
      const updatedLevel = (await getLevelData(db)) as LevelDataType;
      setLevelData(updatedLevel);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to increase XP');
    }
  };

  const handleAddTask = async () => {
    if (!taskName.trim()) {
      Alert.alert('Please enter a task name');
      return;
    }

    try {
      const completionDate = taskDescription.trim() ? Date.now() : undefined;

      await createTask(
        db,
        taskName.trim(),
        taskDescription.trim() || undefined,
        completionDate,
        false
      );

      await loadAllData();
      setTaskName('');
      setTaskDescription('');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add task');
    }
  };

  // ============================================================
  // Tasks
  // ============================================================

  const handleToggleTaskMarked = async (task: TaskType) => {
    try {
      await markTask(db, task.id, !Boolean(task.marked));
      await loadAllData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTask(db, id);
      await loadAllData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
    }
  };

  const startEditTask = (task: TaskType) => {
    setEditingTaskId(task.id);
    setEditingTaskName(task.name);
    setEditingTaskDescription(task.description ?? '');
    setEditingTaskCompletionDate(
      task.completionDate ? String(task.completionDate) : ''
    );
  };

  const handleSaveTaskEdit = async () => {
    if (editingTaskId === null || !editingTaskName.trim()) {
      Alert.alert('Please enter a task name');
      return;
    }

    try {
      const parsedCompletionDate = editingTaskCompletionDate.trim()
        ? Number(editingTaskCompletionDate)
        : undefined;

      await updateTask(
        db,
        editingTaskId,
        editingTaskName.trim(),
        editingTaskDescription.trim() || undefined,
        Number.isNaN(parsedCompletionDate) ? undefined : parsedCompletionDate,
        undefined
      );

      setEditingTaskId(null);
      setEditingTaskName('');
      setEditingTaskDescription('');
      setEditingTaskCompletionDate('');
      await loadAllData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Database Demo</Text>

      {loading && (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" />
        </View>
      )}

      {error && <Text style={styles.errorText}>Error: {error}</Text>}

      { /* Level and XP */ }
      <View style={styles.section}>
        <Text style={styles.subtitle}>Player Progress</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Level:</Text>
            <Text style={styles.value}>{levelData?.level || 1}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>XP:</Text>
            <Text style={styles.value}>{levelData?.xp || 0}</Text>
          </View>
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={[styles.button, styles.buttonPrimary]}
              onPress={handleIncreaseLevel}>
              <Text style={styles.buttonText}>+1 Level</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonSecondary]}
              onPress={handleIncreaseXp}>
              <Text style={styles.buttonText}>+10 XP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      { /* Mood */ }
      <View style={styles.section}>
        <TextInput
          style={styles.input}
          placeholder="Enter mood name (e.g., Happy, Sad, Anxious)"
          value={moodInput}
          onChangeText={setMoodInput}
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]}
          onPress={handleAddMood}>
          <Text style={styles.buttonText}>Add Mood</Text>
        </TouchableOpacity>
      </View>

      { /* Listing moods */ }
      <View style={styles.section}>
        <Text style={styles.subtitle}>Mood Categories ({moods.length})</Text>
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]}
          onPress={handleDeleteMoods}>
          <Text style={styles.buttonText}>Delete Moods</Text>
        </TouchableOpacity>
        {moods.length === 0 ? (
          <Text style={styles.emptyText}>No moods found</Text>
        ) : (
          moods.map((mood) => (
            <View key={mood.id} style={styles.card}>
              <Text style={styles.label}>{mood.name}</Text>
              <Text style={styles.secondaryText}>
                Created: {new Date(mood.createdAt).toLocaleString()}
              </Text>
            </View>
          ))
        )}
      </View>

      { /* Mood log */ }
      <View style={styles.section}>
        <TextInput
          style={styles.input}
          placeholder="Enter existing mood"
          value={moodLogInput}
          onChangeText={setMoodLogInput}
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]}
          onPress={handleAddMoodLog}>
          <Text style={styles.buttonText}>Add Mood Log</Text>
        </TouchableOpacity>
      </View>

      { /* List mood logs */ }
      <View style={styles.section}>
        <Text style={styles.subtitle}>Mood Logs ({moodLogs.length})</Text>
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary, { marginTop: 8 }]}
          onPress={handleDeleteMoodLogs}>
          <Text style={styles.buttonText}>Delete Mood Logs</Text>
        </TouchableOpacity>
        {moodLogs.length === 0 ? (
          <Text style={styles.emptyText}>No mood logs found</Text>
        ) : (
          moodLogs.map((log) => (
            <View key={log.id} style={styles.card}>
              <Text style={styles.label}>{log.name}</Text>
              <Text style={styles.secondaryText}>
                Logged: {new Date(log.createdAt).toLocaleString()}
              </Text>
            </View>
          ))
        )}
      </View>

      { /* Tasks */ }
      <View style={styles.section}>
        <Text style={styles.subtitle}>Tasks ({tasks.length})</Text>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Task name"
            value={taskName}
            onChangeText={setTaskName}
            placeholderTextColor="#999"
          />
          <TextInput
            style={[styles.input, { marginTop: 8 }]}
            placeholder="Task description"
            value={taskDescription}
            onChangeText={setTaskDescription}
            placeholderTextColor="#999"
          />
          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary, { marginTop: 8 }]}
            onPress={handleAddTask}>
            <Text style={styles.buttonText}>Add Task</Text>
          </TouchableOpacity>
        </View>

        {tasks.length === 0 ? (
          <Text style={styles.emptyText}>No tasks found</Text>
        ) : (
          tasks.map((task) => (
            <View key={task.id} style={styles.card}>
              {editingTaskId === task.id ? (
                <>
                  <TextInput
                    style={styles.input}
                    value={editingTaskName}
                    onChangeText={setEditingTaskName}
                    placeholder="Task name"
                    placeholderTextColor="#999"
                  />
                  <TextInput
                    style={[styles.input, { marginTop: 8 }]}
                    value={editingTaskDescription}
                    onChangeText={setEditingTaskDescription}
                    placeholder="Task description"
                    placeholderTextColor="#999"
                  />
                  <TextInput
                    style={[styles.input, { marginTop: 8 }]}
                    value={editingTaskCompletionDate}
                    onChangeText={setEditingTaskCompletionDate}
                    placeholder="Completion date timestamp"
                    keyboardType="numeric"
                    placeholderTextColor="#999"
                  />
                  <View style={styles.buttonGroup}>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        styles.buttonPrimary,
                        { marginTop: 8 },
                      ]}
                      onPress={handleSaveTaskEdit}>
                      <Text style={styles.buttonText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        styles.buttonSecondary,
                        { marginTop: 8 },
                      ]}
                      onPress={() => setEditingTaskId(null)}>
                      <Text style={styles.buttonText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.row}>
                    <Text style={styles.label}>{task.name}</Text>
                    <Text style={styles.value}>
                      {task.marked ? 'Done' : 'Open'}
                    </Text>
                  </View>
                  {task.description ? (
                    <Text style={styles.secondaryText}>{task.description}</Text>
                  ) : null}
                  <Text style={styles.secondaryText}>
                    Created: {new Date(task.createdAt).toLocaleString()}
                  </Text>
                  <Text style={styles.secondaryText}>
                    Completion date:{' '}
                    {task.completionDate
                      ? new Date(task.completionDate).toLocaleString()
                      : 'Not set'}
                  </Text>
                  <View style={styles.buttonGroup}>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        styles.buttonSecondary,
                        { marginTop: 8 },
                      ]}
                      onPress={() => handleToggleTaskMarked(task)}>
                      <Text style={styles.buttonText}>
                        {task.marked ? 'Unmark' : 'Mark Done'}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        styles.buttonPrimary,
                        { marginTop: 8 },
                      ]}
                      onPress={() => startEditTask(task)}>
                      <Text style={styles.buttonText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.button,
                        { backgroundColor: '#b00020', marginTop: 8 },
                      ]}
                      onPress={() => handleDeleteTask(task.id)}>
                      <Text style={styles.buttonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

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
    borderLeftColor: '#000',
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
