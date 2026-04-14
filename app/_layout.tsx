import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { RoutineFormProvider } from '../context/RoutineFormContext';
import { JournalProvider } from '../context/JournalContext';
import { initializeDatabase } from '../services/CreateDatabase';

export default function RootLayout() {
  	return (
		<SQLiteProvider databaseName="app.db" onInit={initializeDatabase}>
			<RoutineFormProvider>
				<JournalProvider>
					<Stack>
						<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
					</Stack>
				</JournalProvider>
			</RoutineFormProvider>
		</SQLiteProvider>
  	);
}