import HomeMoodButton from "../components/HomeMoodButton";
import { Text, View, StyleSheet, ScrollView, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
      
      <ScrollView style={styles.bodyContainer}>
        <Text style={styles.bodyTitle}>Good Morning!</Text>
        
        <Text style={styles.bodySubtitle}>How are you feeling today?</Text>

        <ScrollView horizontal persistentScrollbar style={styles.moodLogBtnContainer} contentContainerStyle={{alignContent:'center', padding:10}}>
          <HomeMoodButton icon="smile" color="#281818bb" bgcolor="#fffc9c"/>
          <HomeMoodButton icon="frown" color="#281818bb" bgcolor="#9ca8ff"/>
          <HomeMoodButton icon="angry" color="#281818bb" bgcolor="#ff9f9c"/>
          <HomeMoodButton icon="meh" color="#281818bb" bgcolor="#bbbed5"/>
          <HomeMoodButton icon="tired" color="#281818bb" bgcolor="#9cf2ff"/>
        </ScrollView>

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
    padding:0,
  },

  bodyContainer: {
    fontSize: 14,
    padding:10,
    flex:1,
  },

  moodLogBtnContainer: {
    backgroundColor: '#e0e0e0',
    borderRadius:10,
    marginVertical:5,
    flex:1,
  },

  bodyTitle: {
    color:'#1a1a55',
    fontWeight:'bold',
    fontSize: 25,
    marginBottom:5
  },

  bodySubtitle: {
    color:'#04040f',
    fontWeight:'semibold',
    fontSize: 20,
     marginBottom: 2
  }
});