import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs screenOptions={{tabBarActiveTintColor: '#69BCFF'}}>
            <Tabs.Screen name="index" 
            options={{
                title:'Home',
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                },
                tabBarIcon: ({ color }) => <FontAwesome6 size={27} name="house" color={color} />,
            }}/>
            <Tabs.Screen name="journal" options={{
               title: 'Journal',
               headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                },
                tabBarIcon: ({ color }) => <FontAwesome6 size={27} name="book" color={color} />,
            }} />
            <Tabs.Screen name="sleep" options={{
                title:'Sleep',
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                },
                tabBarIcon: ({ color }) => <FontAwesome6 size={27} name="bed" color={color} />,
            }} />
            <Tabs.Screen name="mood" options={{                
                title:'Mood',
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                },
                tabBarIcon: ({ color }) => <FontAwesome6 size={27} name="face-grin" color={color} />,
            }} />
            <Tabs.Screen name="tasks" options={{
               title: 'Tasks', 
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                },
              tabBarIcon: ({ color }) => <FontAwesome6 size={27} name="bars-progress" color={color} />,
            }} />
            <Tabs.Screen name="routines" options={{
               title: 'Routines', 
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                },
              tabBarIcon: ({ color }) => <FontAwesome6 size={27} name="repeat" color={color} />,
            }} />
        </Tabs>
    );
}
