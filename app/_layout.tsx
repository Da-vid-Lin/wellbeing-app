import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { initializeDatabase } from '../services/createDatabase';

export default function RootLayout() {
  	return (
		<SQLiteProvider databaseName="app.db" onInit={initializeDatabase}>
    		<Stack>
      			<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    		</Stack>
		</SQLiteProvider>
  	);
}