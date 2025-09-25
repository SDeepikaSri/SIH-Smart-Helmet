// screens/EnhancedCrashSimulator.js
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const LOG_KEY = '@crash_logs';

const simulatedDataSequence = [
  { acc: { x: 0, y: 0, z: 9.8 }, gyro: { x: 0, y: 0, z: 0 } },
  { acc: { x: 1, y: 2, z: 10 }, gyro: { x: 0.1, y: 0.2, z: 0 } },
  { acc: { x: 30, y: 40, z: 50 }, gyro: { x: 5, y: 6, z: 7 } }, // Crash spike
  { acc: { x: 2, y: 1, z: 9.7 }, gyro: { x: 0, y: 0.1, z: 0.2 } },
];

const THRESH_ACC = 20;
const BUFFER_SIZE = 5;

export default function EnhancedCrashSimulator() {
  const [buffer, setBuffer] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [crashDetected, setCrashDetected] = useState(false);

  const navigation = useNavigation();

  const magnitude = ({ x, y, z }) => Math.sqrt(x * x + y * y + z * z);

  const detectCrash = (acc) => {
    const currentMag = magnitude(acc);
    if (currentMag > THRESH_ACC) {
      const prevMags = buffer.map((b) => magnitude(b.acc));
      const avgPrev = prevMags.length
        ? prevMags.reduce((a, b) => a + b, 0) / prevMags.length
        : 0;
      if (Math.abs(currentMag - avgPrev) > 10) {
        return true;
      }
    }
    return false;
  };

  const logCrashEvent = async (crashData) => {
    try {
      const jsonValue = await AsyncStorage.getItem(LOG_KEY);
      const logs = jsonValue != null ? JSON.parse(jsonValue) : [];
      logs.push(crashData);
      await AsyncStorage.setItem(LOG_KEY, JSON.stringify(logs));
    } catch (e) {
      console.warn('Failed to log crash event', e);
    }
  };

  const simulateStep = async () => {
    const data = simulatedDataSequence[currentIndex % simulatedDataSequence.length];
    setBuffer((prev) => {
      const newBuffer = [...prev, data];
      if (newBuffer.length > BUFFER_SIZE) newBuffer.shift();
      return newBuffer;
    });

    const isCrash = detectCrash(data.acc);
    setCrashDetected(isCrash);

    setCurrentIndex((prev) => prev + 1);

    if (isCrash) {
      Alert.alert('Crash Detected!', 'Simulated crash detected successfully.');

      const crashData = {
        riderName: 'Akshaya',
        riderPhoto: 'https://media.licdn.com/dms/image/v2/D5603AQHTWzQa2C6Zmw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1732242437925?e=1761782400&v=beta&t=OqyhXkCUra_mLdy_zXWiVkCk4AK8nhTRp2itq0XzxTY',
        latitude: 37.4219983,
        longitude: -122.084,
        speed: 70,
        impact: 'Severe',
        time: Date.now(),
      };

      await logCrashEvent(crashData);

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Crash Detected!',
          body: 'Tap to view crash details.',
          data: { crashData },
        },
        trigger: null,
      });

      navigation.navigate('CrashDetails', { crashData });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enhanced Crash Simulator</Text>
      <Button title="Simulate Crash Data" onPress={simulateStep} />
      <Text style={[styles.status, crashDetected && styles.alert]}>
        Crash Status: {crashDetected ? 'Crash Detected!' : 'No Crash'}
      </Text>

      <ScrollView style={styles.scrollView}>
        <Text style={styles.bufferTitle}>Recent Acceleration Magnitudes</Text>
        {buffer.map((b, i) => (
          <View key={i} style={styles.bufferItem}>
            <Text style={styles.bufferText}>{magnitude(b.acc).toFixed(2)} m/s²</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'flex-start', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: '#e6f0ff',
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#003366' },
  status: { fontSize: 20, marginVertical: 20, fontWeight: '600', color: '#007bff' },
  alert: { color: '#d32f2f' },
  scrollView: { width: '100%', marginTop: 10 },
  bufferTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, borderBottomWidth: 1, borderColor: '#bbb' },
  bufferItem: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  bufferText: {
    fontSize: 16,
    color: '#222',
  }
});
