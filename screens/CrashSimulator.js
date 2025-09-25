import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import * as Notifications from 'expo-notifications';

export default function CrashSimulator() {
  const simulateCrash = async () => {
    const crashData = {
      riderName: 'Deepika',
      riderPhoto: 'https://example.com/photo.jpg',
      latitude: 37.4219983,
      longitude: -122.084,
      speed: 70,
      impact: 'Moderate',
      time: Date.now(),
    };

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Crash detected!',
        body: 'Tap to view details.',
        data: { crashData },
      },
      trigger: null,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crash Simulator</Text>
      <Button title="Simulate Crash" onPress={simulateCrash} color="#d32f2f" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff'},
  title: {fontSize: 28, marginBottom: 30, fontWeight: 'bold', color: '#d32f2f'},
});
