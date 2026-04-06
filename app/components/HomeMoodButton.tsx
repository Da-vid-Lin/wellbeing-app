import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {View, Alert} from "react-native";

type HMBprops = {
    icon: string; // FA icons: icons.expo.fyi
    color: string;
    bgcolor: string;
};

export default function HomeMoodButton(props: HMBprops){

    const iconPress = () => {
        Alert.alert("clicked", props.icon);
    }

    return(
        <View style={{
                backgroundColor:props.bgcolor,
                padding: 10,
                borderRadius:5,
                marginHorizontal:5,
            }}>
            <FontAwesome6 name={props.icon} size={50} color={props.color} onPress={iconPress}></FontAwesome6>
        </View>
    );
}