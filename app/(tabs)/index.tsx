import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HomeMoodButton from "../../components/HomeMoodButton";
import MoodComponent from "../../components/moodlog/MoodComponent";

export default function Index() {
  return (
    <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
      
      <ScrollView style={styles.bodyContainer}>
        <WelcomeMessage/>
        <MoodComponent/>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
    backgroundColor: '#f8fbff',
    gap: 0,
    padding:0,
  },

  bodyContainer: {
    fontSize: 14,
    flex:1,
  },

  welcomeMessage: {
    color:'#1a1a55',
    fontSize: 25,
    marginLeft: 10,
    marginTop: 40,
    marginBottom: 0
  },
});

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
        <Text style={styles.welcomeMessage}>Good {timeMessage}, name!</Text>
    )
}
