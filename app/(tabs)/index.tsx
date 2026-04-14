import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AddButton from '../../components/AddButton';
import MoodComponent from "../../components/moodlog/HomeMoodComponent";

export default function Index() {
  return (
    <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
      
      <ScrollView style={styles.bodyContainer}>
        <WelcomeMessage/>
        <MoodComponent/>

        <AddButton label="+ View Advice" route="../home/viewAdvice" />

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
    color:'#000000',
    fontSize: 25,
    marginLeft: 10,
    marginTop: 35,
    marginBottom: 0
  },
});

function WelcomeMessage(){
    let currentHour = new Date().getHours();
    let timeMessage = "morning";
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
