import { useFocusEffect, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import AddButton from '../../components/AddButton';
import MoodComponent from "../../components/moodlog/HomeMoodComponent";
import { getTasksByCompletion } from "../../services/TaskService";

type TaskRow = {
    id: number;
    name: string;
    description: string | null;
    completionDate: number | null;
    marked: number;
    createdAt: number;
};

export default function Index() {
    const router = useRouter();
    const db = useSQLiteContext();
    const [pendingTasks, setPendingTasks] = useState<TaskRow[]>([]);

    const loadPendingTasks = useCallback(async () => {
        const tasks = (await getTasksByCompletion(db, false)) as TaskRow[];
        setPendingTasks(tasks);
    }, [db]);

    useFocusEffect(
        useCallback(() => {
            loadPendingTasks();
        }, [loadPendingTasks])
    );

  	return (
    	<ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
    		<View style={styles.section}>
				<View style={styles.content}>
					<WelcomeMessage/>
					<MoodComponent/>
				</View>
      		</View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Pending Tasks</Text>
                    <Pressable
                        style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
                        onPress={() => router.push('/(tabs)/tasks')}
                    >
                        <Text style={styles.linkButtonText}>View all tasks...</Text>
                    </Pressable>
                </View>

                {pendingTasks.length === 0 ? (
                    <Text style={styles.emptyText}>You have no pending tasks right now.</Text>
                ) : (
                    pendingTasks.map((task) => (
                        <View key={task.id} style={styles.taskRow}>
                            <Text style={styles.taskName}>{task.name}</Text>
                            <Text style={styles.taskMeta}>
                                {task.description?.trim() ? task.description : 'No description'}
                            </Text>
                            <Text style={styles.taskMeta}>
                                Created: {new Date(task.createdAt).toLocaleString()}
                            </Text>
                        </View>
                    ))
                )}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Advices</Text>
                <Text style={styles.sectionDescription}>
                    Get the latest health advice from experts and trusted sources.
                </Text>
                <AddButton label="🔍 Get advices" route="../home/viewAdvice" />
            </View>
    	</ScrollView>
  );
}

const styles = StyleSheet.create({
 	container: {
    	backgroundColor: '#F0F4F8',
  	},
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 24,
    },

  	section: {
    	backgroundColor: '#FFFFFF',
    	borderRadius: 12,
    	padding: 12,
    	marginBottom: 16,
    	shadowColor: '#000',
    	shadowOpacity: 0.06,
    	shadowRadius: 6,
    	shadowOffset: { width: 0, height: 2 },
    	elevation: 2,
  	},

	content: {
		minHeight: 220,
	},

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        gap: 12,
    },

    sectionTitle: {
        color: '#111827',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },

    sectionDescription: {
        color: '#6B7280',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 8,
    },

  	welcomeMessage: {
    	color:'#000000',
        fontWeight: '700',
    	fontSize: 25,
<<<<<<< HEAD
    	marginLeft: 10,
    	marginTop: 15,
    	marginBottom: 0
=======
>>>>>>> 433b87a6684dae84bccdd4733456a5f29e89e782
  	},

    linkButton: {
        backgroundColor: '#1B5E8B',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },

    linkButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },

    emptyText: {
        color: '#6B7280',
        fontSize: 14,
    },

    taskRow: {
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        paddingTop: 12,
        marginTop: 12,
    },

    taskName: {
        color: '#111827',
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },

    taskMeta: {
        color: '#6B7280',
        fontSize: 13,
        marginBottom: 2,
    },

    pressed: {
        opacity: 0.7,
    },
});

function WelcomeMessage(){
    let currentHour = new Date().getHours();
    let timeMessage = "morning";
    if (currentHour > 18){
        timeMessage="evening";
    }
    else if (currentHour > 12){
        timeMessage = "afternoon";
    }
    return(
        <Text style={styles.welcomeMessage}>Good {timeMessage}!</Text>
    )
}
