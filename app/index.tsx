import { Text, View } from "react-native";
import React from 'react';
import MoodComponent from './moodlog/MoodLog';

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <MoodComponent/>
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}

