import { SleepProvider } from '@/context/sleepContext';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { JournalProvider } from '../context/JournalContext';
import { RoutineFormProvider } from '../context/RoutineFormContext';
import { initializeDatabase } from '../services/CreateDatabase';

export default function RootLayout() {
  	return (
		<SQLiteProvider databaseName="app.db" onInit={initializeDatabase}>
			<RoutineFormProvider>
				<JournalProvider>
          			<SleepProvider>
					  	<Stack>
						  	<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
					  	</Stack>
          			</SleepProvider>
				</JournalProvider>
			</RoutineFormProvider>
		</SQLiteProvider>
  	);
}
