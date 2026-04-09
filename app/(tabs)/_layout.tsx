import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{ title: 'Home' }} />
            <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
            <Tabs.Screen name="sleep" options={{ title: 'Sleep' }} />
            <Tabs.Screen name="mood" options={{ title: 'Mood' }} />
            <Tabs.Screen name="tasks" options={{ title: 'Task' }} />
            <Tabs.Screen name="databaseDemo" options={{ title: 'Demo' }} />
        </Tabs>
    );
}