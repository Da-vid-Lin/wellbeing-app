import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs>
            <Tabs.Screen name="index" 
            options={{
                title:'Home',
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                }
            }}/>
            <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
            <Tabs.Screen name="sleep" options={{ title: 'Sleep' }} />
            <Tabs.Screen name="mood" options={{                
                title:'Mood',
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                }}} />
            <Tabs.Screen name="tasks" options={{ title: 'Task' }} />
        </Tabs>
    );
}