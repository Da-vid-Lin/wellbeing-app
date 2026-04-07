import { Text, View } from "react-native";

export default function MoodComponent(){
    return (
        <Moody/>
    )
}

function Moody(){
    return(
        <View>
            <WelcomeMessage/>
        </View>
    )
}

function WelcomeMessage(){
    var currentHour = new Date().getHours();
    var timeMessage = "morning";
    if (currentHour > 18){
        timeMessage="evening";
    }
    else if (currentHour > 12){
        timeMessage = "afternoon";
    }
    return(
        <View
            style={{
            justifyContent: "center",
            alignItems: "center",
            }}
        >
        <Text>Good {timeMessage} (will add name here)!</Text>
        </View>
    )
}