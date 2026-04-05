import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, ScrollView, View } from 'react-native';
import { Image } from 'expo-image';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HelloWave } from '@/components/hello-wave';

const MOODS = [
  { id: 'very_happy', label: 'Very Happy', emoji: '😁', colorLight: '#FFD54F', colorDark: '#6A4F00' },
  { id: 'happy', label: 'Happy', emoji: '🙂', colorLight: '#FFF176', colorDark: '#7A6B00' },
  { id: 'neutral', label: 'Neutral', emoji: '😐', colorLight: '#E0E0E0', colorDark: '#3C3C3C' },
  { id: 'sad', label: 'Sad', emoji: '😔', colorLight: '#90CAF9', colorDark: '#113E63' },
  { id: 'angry', label: 'Angry', emoji: '😡', colorLight: '#EF9A9A', colorDark: '#581313' },
  { id: 'anxious', label: 'Anxious', emoji: '😰', colorLight: '#CE93D8', colorDark: '#48224A' },
];

export default function WellbeingScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedMood = MOODS.find((m) => m.id === selected) ?? null;

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">How are you feeling today?</ThemedText>
        <ThemedText>
          Tap a mood below to record how you're doing. You can change it anytime.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.moodRowContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {MOODS.map((m) => {
            const isSelected = selected === m.id;
            return (
              <TouchableOpacity
                key={m.id}
                onPress={() => setSelected(m.id)}
                style={[
                  styles.moodCard,
                  { backgroundColor: m.colorLight },
                  isSelected && styles.moodCardSelected,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={m.label}
              >
                <ThemedText type="title" style={styles.emojiText}>
                  {m.emoji}
                </ThemedText>
                <ThemedText type="defaultSemiBold" style={styles.moodLabel}>
                  {m.label}
                </ThemedText>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </ThemedView>

      <ThemedView style={styles.selectionContainer}>
        {selectedMood ? (
          <>
            <ThemedText type="subtitle">Today's mood</ThemedText>
            <View style={styles.selectionRow}>
              <ThemedText type="title" style={styles.selectedEmoji}>
                {selectedMood.emoji}
              </ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.selectedLabel}>
                {selectedMood.label}
              </ThemedText>
            </View>
            <ThemedText>
              {selected === 'very_happy' && 'Great! Keep enjoying the day.'}
              {selected === 'happy' && 'Nice — celebrate the good moments.'}
              {selected === 'neutral' && "It's okay to have a neutral day."}
              {selected === 'sad' && 'Sorry you are feeling down — consider a short walk.'}
              {selected === 'angry' && 'Try a breathing exercise to calm down.'}
              {selected === 'anxious' && 'Grounding technique: name 5 things you can see.'}
            </ThemedText>
          </>
        ) : (
          <ThemedText>No mood selected yet.</ThemedText>
        )}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const CARD_WIDTH = 120;
const CARD_HEIGHT = 140;

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  moodRowContainer: {
    marginVertical: 12,
    height: CARD_HEIGHT,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  moodCard: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT - 10,
    borderRadius: 12,
    marginHorizontal: 8,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  moodCardSelected: {
    borderWidth: 3,
    borderColor: '#424242',
    transform: [{ scale: 1.03 }],
  },
  emojiText: {
    fontSize: 36,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 14,
    textAlign: 'center',
  },
  selectionContainer: {
    gap: 8,
    marginBottom: 16,
  },
  selectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 8,
  },
  selectedEmoji: {
    fontSize: 32,
  },
  selectedLabel: {
    fontSize: 18,
  },
});
