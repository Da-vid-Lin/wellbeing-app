import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  <Stack>
      <Stack.Screen name="index" 
      options={{title:'Home',
                headerStyle:{
                  backgroundColor:'#69BCFF'
                },
                headerTitleStyle:{
                  fontWeight:'bold',
                  fontSize:30
                }
              }}/>
  </Stack>
  );
}
