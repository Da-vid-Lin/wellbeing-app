import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { RoutineFormProvider } from '../context/RoutineFormContext';
import { initializeDatabase } from '../services/createDatabase';

export default function RootLayout() {
  	return (
		<SQLiteProvider databaseName="app.db" onInit={initializeDatabase}>
			<RoutineFormProvider>
				<Stack>
					<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				</Stack>
			</RoutineFormProvider>
		</SQLiteProvider>
  	);
}