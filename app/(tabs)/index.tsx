import { StyleSheet, Text, View } from "react-native";
import AddButton from '../../components/AddButton';
import MoodComponent from "../../components/moodlog/HomeMoodComponent";

export default function Index() {
  	return (
    	<View style={styles.container}>
      
      		<View style={styles.section}>
				<View style={styles.content}>
					<WelcomeMessage/>
					<MoodComponent/>
				</View>

       			<AddButton label="+ View Advice" route="../home/viewAdvice" />
      		</View>
    	</View>
  );
}

const styles = StyleSheet.create({
 	container: {
    	flex: 1,
    	backgroundColor: '#F0F4F8',
    	paddingHorizontal: 16,
    	paddingTop: 16,
  	},

  	section: {
    	flex: 1,
    	backgroundColor: '#FFFFFF',
    	borderRadius: 12,
    	padding: 12,
    	marginBottom: 16,
    	shadowColor: '#000',
    	shadowOpacity: 0.06,
    	shadowRadius: 6,
    	shadowOffset: { width: 0, height: 2 },
    	elevation: 2,
  	},

	content: {
		flex: 1,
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
