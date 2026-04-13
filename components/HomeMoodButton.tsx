import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {View, Alert, Text} from "react-native";

type HMBprops = {
    width: number;
    mood: string;
    
};

export default function HomeMoodButton(props: HMBprops){
    var icon="meh-blank";
    var color = "#747273a3";
    var bgcolor ="#cfcfcf";

    var fontsize = 15;
    if (props.width > 200){
        fontsize = 40;
    }

    if (props.mood=="Happy"){
        icon="smile";
        color = "#c66000a3";
        bgcolor ="#ffe8a5";
    }

    else if (props.mood=="angry"){
        icon="angry";
        color = "#a32e2ebb";
        bgcolor ="#rgb(255, 140, 122)";
    }
    else if (props.mood=="upset"){
        icon="frown";
        color = "#4e50cebb";
        bgcolor ="#b5c5ff";
    }
    else if (props.mood=="bored"){
        icon="meh";
        color = "#7c7c98bb";
        bgcolor ="#cfd2e8";
    }
    else if (props.mood=="tired"){
        icon="tired";
        color = "#477892bb";
        bgcolor ="#bef6ff";
    }

        else if (props.mood=="Anxious"){
        icon="grimace";
        color = "#684792bb";
        bgcolor ="#d0beff";
    }

    return(
        <View style={{
                backgroundColor:bgcolor,
                borderRadius:7,
                padding: 10,
                width: props.width,
                height: 70,
                marginHorizontal:5,
            }}>
            <Text style={{fontSize: fontsize,color:color}}><FontAwesome6 name={icon} size={50} color={color}></FontAwesome6>  {props.mood}</Text>
        </View>
    );
}