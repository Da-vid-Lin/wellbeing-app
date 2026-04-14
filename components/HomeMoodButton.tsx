import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {View, Text, StyleSheet } from "react-native";

type HMBprops = {
    width: number;
    mood: string;
    date: string;
    
};

// individual mood option
export default function HomeMoodButton(props: HMBprops){
    // default custom mood
    var icon="user-pen";
    var color = "#747273a3";
    var bgcolor ="#c5c6d0";

    // presets
    // happy
    if (props.mood=="happy"){
        icon="smile";
        color = "#c66000a3";
        bgcolor ="#ffe8a5";
    }

    // angry
    else if (props.mood=="angry"){
        icon="angry";
        color = "#a32e2ebb";
        bgcolor ="#rgb(255, 140, 122)";
    }

    // sad
    else if (props.mood=="sad"){
        icon="frown";
        color = "#4e50cebb";
        bgcolor ="#b5c5ff";
    }

    // bored
    else if (props.mood=="bored"){
        icon="meh";
        color = "#7c7c98bb";
        bgcolor ="#cfd2e8";
    }

    // tired
    else if (props.mood=="tired"){
        icon="tired";
        color = "#477892bb";
        bgcolor ="#bef6ff";
    }

    // anxious
    else if (props.mood=="anxious"){
        icon="grimace";
        color = "#684792bb";
        bgcolor ="#d0beff";
    }

    
    const styles = StyleSheet.create({
        name: {
            color: color,
            fontWeight:700,
            fontSize:18,
        },
        date: {
            color: color
        },
        row: {
            flexDirection:'row',
            columnGap:5,
            alignItems:'center',
        },
    })

    var fontsize = 15;

    // if the mood isnt going to be wide, then its label/name should appear underneath the icon
    if (props.width > 200){
        fontsize = 40;
        return(
            <View style={{
                flex: 1,
                flexDirection: 'row',
                backgroundColor:bgcolor,
                borderRadius:7,
                padding: 10,
                height: 85,
                }}>
                <View style={styles.row}>
                    <FontAwesome6 name={icon} size={50} color={color}></FontAwesome6>  
                    <View>
                        <Text style={styles.name}>{props.mood}</Text>
                        <Text style={styles.date}>{props.date}</Text>
                    </View>
                </View>
            </View>
        );
    }

    // wide, so its name can appear next to the face 
    else{
        return(
        <View style={{
            flex: 1,
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor:bgcolor,
            borderRadius:7,
            padding: 10,
            width: props.width,
            height: props.width,
            marginHorizontal:5,
            }}>
            <FontAwesome6 name={icon} size={50} color={color}></FontAwesome6>  
            <View style={{justifyContent: 'center',alignItems: 'center'}}>
                <Text style={styles.name}>{props.mood}</Text>
                <Text style={styles.date}>{props.date}</Text>
            </View>
        </View>
        );
    }


}