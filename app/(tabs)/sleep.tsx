import SleepDisplay from '@/components/sleepDisplay';
import { Text, View } from 'react-native';

export default function SleepScreen() {
    return (
        <View>
            <Text>Sleep</Text>
            <SleepDisplay></SleepDisplay>
        </View>
    );
}