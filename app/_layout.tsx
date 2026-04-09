import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { RoutineFormProvider } from '../context/RoutineFormContext';
import { initializeDatabase } from '../services/CreateDatabase';
import { SleepProvider } from '@/context/sleepContext';

export default function RootLayout() {
  	return (
		<SQLiteProvider databaseName="app.db" onInit={initializeDatabase}>
			<RoutineFormProvider>
				<SleepProvider>
					<Stack>
						<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
					</Stack>
				</SleepProvider>
			</RoutineFormProvider>
		</SQLiteProvider>
  	);
}