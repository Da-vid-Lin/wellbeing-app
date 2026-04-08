import {View, Text} from 'react-native';
import AddButton from './TaskButton';

export default function SleepDisplay(){
    return(
        <View>
            <Text>Sleep display</Text>
            <AddButton label="+ New Sleep Log" route="/sleep/createSleepLog"></AddButton>
        </View>
        
    );
}