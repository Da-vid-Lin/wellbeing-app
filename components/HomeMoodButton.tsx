import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {View, Alert, Text, StyleSheet } from "react-native";

type HMBprops = {
    width: number;
    mood: string;
    date: string;
    
};

export default function HomeMoodButton(props: HMBprops){
    var icon="user-pen";
    var color = "#747273a3";
    var bgcolor ="#cfcfcf";

    if (props.mood=="happy"){
        icon="smile";
        color = "#c66000a3";
        bgcolor ="#ffe8a5";
    }

    else if (props.mood=="angry"){
        icon="angry";
        color = "#a32e2ebb";
        bgcolor ="#rgb(255, 140, 122)";
    }
    else if (props.mood=="sad"){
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

    else if (props.mood=="anxious"){
        icon="grimace";
        color = "#684792bb";
        bgcolor ="#d0beff";
    }

    
    const styles = StyleSheet.create({
        name: {
            color: color
        },
        date: {
            color: color
        },
    })

    var fontsize = 15;
    if (props.width > 200){
        fontsize = 40;
        return(
            <View style={{
                flex: 1,
                flexDirection: 'row',
                backgroundColor:bgcolor,
                borderRadius:7,
                padding: 10,
                width: props.width,
                height: 85,
                marginHorizontal:5,
                }}>
                <view style={{fontSize: fontsize,color:color}}>
                    <FontAwesome6 name={icon} size={50} color={color}></FontAwesome6>  
                    <View>
                        <Text style={styles.name}>{props.mood}</Text>
                        <Text style={styles.date}>{props.date}</Text>
                    </View>
                </view>
            </View>
        );
    }
    else{
        return(
        <View style={{
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor:bgcolor,
            borderRadius:7,
            padding: 10,
            width: props.width,
            height: 85,
            marginHorizontal:5,
            }}>
            <view style={{fontSize: fontsize,color:color}}>
                <FontAwesome6 name={icon} size={50} color={color} style={{justifyContent: 'center',alignItems: 'center'}}></FontAwesome6>  
                <View style={{justifyContent: 'center',alignItems: 'center'}}>
                    <Text style={styles.name}>{props.mood}</Text>
                    <Text style={styles.date}>{props.date}</Text>
                </View>
            </view>
        </View>
        );
    }


}