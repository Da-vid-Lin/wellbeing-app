import { Text, View, StyleSheet, ScrollView, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
      
      <ScrollView style={styles.bodyContainer}>
        <Text style={styles.bodyTitle}>Good Morning!</Text>
        
        <Text style={styles.bodySubtitle}>How are you feeling today?</Text>
        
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
  },

  bodyContainer: {
    fontSize: 14,
    padding:10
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