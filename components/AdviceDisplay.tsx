import { Stack } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

type Advice = {
    name: string;
    description: string;
    link: string;
    tags: Tag[];
};

type Tag = 'Mental Health' | 'Sleep' | 'Study' | 'Physical Health' | 'Crisis Support' | 'Mindfulness';

const Tags: Tag[] = ['Mental Health', 'Sleep', 'Study', 'Physical Health', 'Crisis Support', 'Mindfulness'];

const AdviceData: Advice[] = [
    { name: 'Mind Matters', description: 'Mental health support for university students', link: 'https://www.mind.org.uk/for-young-people', tags: ['Mental Health'] },
    { name: 'Student Space', description: 'Resources and support for student wellbeing', link: 'https://studentspace.org.uk', tags: ['Mental Health'] },
    { name: 'Sleep Foundation', description: 'Guides on healthy sleep habits for students', link: 'https://www.sleepfoundation.org/teens-and-sleep', tags: ['Sleep'] },
    { name: 'NHS Every Mind Matters', description: 'Tips for managing stress and anxiety', link: 'https://www.nhs.uk/every-mind-matters', tags: ['Mental Health', 'Physical Health'] },
    { name: 'Headspace for Students', description: 'Guided meditation and mindfulness exercises', link: 'https://www.headspace.com/students', tags: ['Mindfulness', 'Mental Health'] },
    { name: 'Student Minds', description: "UK's student mental health charity", link: 'https://www.studentminds.org.uk', tags: ['Mental Health'] },
    { name: 'Samaritans', description: "24/7 support if you're feeling overwhelmed", link: 'https://www.samaritans.org', tags: ['Crisis Support', 'Mental Health'] },
    { name: 'Time to Change', description: 'Ending mental health stigma on campus', link: 'https://www.time-to-change.org.uk', tags: ['Mental Health'] },
    { name: 'Todoist Student Guide', description: 'Productivity tips and task management for students', link: 'https://todoist.com/productivity-methods', tags: ['Study'] },
    { name: 'Calm Study Tips', description: 'Techniques for reducing study-related stress', link: 'https://www.calm.com/blog/study-tips', tags: ['Mindfulness', 'Study'] },
    { name: 'NHS Sleep Tips', description: 'Evidence-based advice for better sleep from the NHS', link: 'https://www.nhs.uk/live-well/sleep-and-tiredness/sleep-tips', tags: ['Sleep', 'Physical Health'] },
    { name: 'Pomodoro Technique', description: 'Time management method to boost focus and avoid burnout', link: 'https://todoist.com/productivity-methods/pomodoro-technique', tags: ['Study'] },
    { name: 'Shout 85258', description: 'Free, confidential text crisis support — text SHOUT to 85258', link: 'https://www.giveusashout.org', tags: ['Crisis Support'] },
    { name: 'Anxiety UK', description: 'Support and resources for students with anxiety', link: 'https://www.anxietyuk.org.uk', tags: ['Mental Health', 'Crisis Support'] },
    { name: 'NHS Couch to 5K', description: 'Beginner running plan to improve physical and mental health', link: 'https://www.nhs.uk/live-well/exercise/running-and-aerobic-exercises/get-running-with-couch-to-5k', tags: ['Physical Health'] },
    { name: 'Eat Well Guide', description: "NHS guidance on balanced nutrition for students", link: 'https://www.nhs.uk/live-well/eat-well', tags: ['Physical Health'] },
    { name: 'Insight Timer', description: 'Free meditation and sleep music app for students', link: 'https://insighttimer.com', tags: ['Mindfulness', 'Sleep'] },
    { name: 'The Mix', description: 'Mental health and life advice for under-25s', link: 'https://www.themix.org.uk', tags: ['Mental Health', 'Crisis Support'] },
    { name: 'Notion Student Guide', description: 'Organise your notes, tasks and study schedule', link: 'https://www.notion.so/students', tags: ['Study'] },
    { name: 'Khan Academy', description: 'Free courses to support and supplement your studies', link: 'https://www.khanacademy.org', tags: ['Study'] },
    { name: 'Young Minds', description: 'Mental health support and advice for young people', link: 'https://www.youngminds.org.uk', tags: ['Mental Health'] },
    { name: 'Calm Breathing Exercise', description: 'Simple 4-7-8 breathing technique to reduce anxiety quickly', link: 'https://www.healthline.com/health/4-7-8-breathing', tags: ['Mindfulness', 'Mental Health'] },
    { name: 'Sleep Cycle Guide', description: 'Understanding sleep stages for better rest and recovery', link: 'https://www.sleepfoundation.org/stages-of-sleep', tags: ['Sleep'] },
    { name: 'Anki Flashcards', description: 'Spaced repetition flashcard tool proven to improve memory retention', link: 'https://apps.ankiweb.net', tags: ['Study'] },
    { name: 'Papyrus UK', description: 'Suicide prevention and mental health support for young people', link: 'https://www.papyrus-uk.org', tags: ['Crisis Support'] },
    { name: 'NHS Mental Health Apps', description: 'NHS-approved apps for mental health and wellbeing', link: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/mental-health-apps', tags: ['Mental Health', 'Mindfulness'] },
    { name: 'Sport England — Get Active', description: 'Find local sports and fitness activities near your campus', link: 'https://www.sportengland.org/stayinworkout', tags: ['Physical Health'] },
    { name: 'Forest App', description: 'Stay focused and off your phone while studying', link: 'https://www.forestapp.cc', tags: ['Study', 'Mindfulness'] },
    { name: 'SleepTown', description: 'Gamified app to help build a consistent sleep schedule', link: 'https://sleeptown.seekrtech.com', tags: ['Sleep'] },
    { name: 'Befrienders Worldwide', description: 'International emotional support network and crisis helplines', link: 'https://www.befrienders.org', tags: ['Crisis Support'] },
];

export default function AdviceDisplay() {
    const [query, setQuery] = useState('');
    const [activeTag, setActiveTag] = useState<Tag | null>(null);

    const filtered = AdviceData.filter((item) => {
        const matchesQuery =
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase());
        const matchesTag = activeTag === null || item.tags.includes(activeTag);
        return matchesQuery && matchesTag;
    });

    return (
        <>
        <Stack.Screen options={{ title: 'Advice' }} />
        <View style={styles.container}>
            <TextInput
                style={styles.searchBar}
                placeholder="Search advice..."
                value={query}
                onChangeText={setQuery}
            />
            <ScrollView
                horizontal
                persistentScrollbar
                style={styles.tagRow}
                contentContainerStyle={styles.tagRowContent}
            >
                <Pressable
                    style={[styles.tag, activeTag === null && styles.tagActive]}
                    onPress={() => setActiveTag(null)}
                >
                    <Text style={[styles.tagText, activeTag === null && styles.tagTextActive]}>All</Text>
                </Pressable>
                {Tags.map((tag) => (
                    <Pressable
                        key={tag}
                        style={[styles.tag, activeTag === tag && styles.tagActive]}
                        onPress={() => setActiveTag(activeTag === tag ? null : tag)}
                    >
                        <Text style={[styles.tagText, activeTag === tag && styles.tagTextActive]}>{tag}</Text>
                    </Pressable>
                ))}
            </ScrollView>
            <ScrollView style={styles.section}>
                {filtered.length === 0 ? (
                    <Text>No results found</Text>
                ) : (
                    filtered.map((item, index) => (
                        <Pressable
                            key={index}
                            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                            onPress={() => Linking.openURL(item.link)}
                        >
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.description}>{item.description}</Text>
                            <View style={styles.tagList}>
                                {item.tags.map((tag) => (
                                    <View key={tag} style={styles.tagPill}>
                                        <Text style={styles.tagPillText}>{tag}</Text>
                                    </View>
                                ))}
                            </View>
                        </Pressable>
                    ))
            )}
            </ScrollView>
        </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    	backgroundColor: '#F0F4F8',
    },
    searchBar: {
        borderWidth: 1,
        borderColor: '#c7c2b8',
        backgroundColor: '#ffffff',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
    },
    section: {
    	backgroundColor: '#FFFFFF',
    	borderRadius: 12,
    	padding: 12,
    	marginBottom: 60,
    	shadowColor: '#000',
    	shadowOpacity: 0.06,
    	shadowRadius: 6,
    	shadowOffset: { width: 0, height: 2 },
    	elevation: 2,
  	},
    tagRow: {
        height: 56,
        marginBottom: 12,
        flexGrow: 0,
    },
    tagRowContent: {
        height: 56,
        gap: 8,
        paddingRight: 8,
    },
    tag: {
        height: 36,
        paddingHorizontal: 14,
        paddingVertical: 5, 
        borderRadius: 20,
        backgroundColor: '#1B5E8B',
    },
    tagActive: {
        backgroundColor: '#3f9ea8',
    },
    tagText: {
        color: '#fff',
    },
    tagTextActive: {
        color: '#fff',
    },
    row: {
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    pressed: {
        opacity: 0.7,
    },
    name: {
        fontSize: 15,
        fontWeight: '500',
        marginBottom: 2,
    },
    description: {
        fontSize: 13,
        color: '#666',
        marginBottom: 6,
    },
    tagList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    tagPill: {
        backgroundColor: '#F0F0F0',
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    tagPillText: {
        fontSize: 11,
        color: '#555',
    },
});