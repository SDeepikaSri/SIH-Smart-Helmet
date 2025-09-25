// screens/CrashLogsScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LOG_KEY = '@crash_logs';

export default function CrashLogsScreen() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(LOG_KEY);
        const data = jsonValue != null ? JSON.parse(jsonValue) : [];
        setLogs(data.reverse()); // newest first
      } catch (e) {
        console.warn('Failed to load crash logs', e);
      }
    };

    fetchLogs();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.logItem}>
      <Text style={styles.label}>Rider:</Text>
      <Text style={styles.value}>{item.riderName}</Text>

      <Text style={styles.label}>Time:</Text>
      <Text style={styles.value}>{new Date(item.time).toLocaleString()}</Text>

      <Text style={styles.label}>Location:</Text>
      <Text style={styles.value}>
        {item.latitude.toFixed(5)}, {item.longitude.toFixed(5)}
      </Text>

      <Text style={styles.label}>Speed:</Text>
      <Text style={styles.value}>{item.speed} km/h</Text>

      <Text style={styles.label}>Impact:</Text>
      <Text style={styles.value}>{item.impact}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Crash Logs</Text>
      <FlatList
        data={logs}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No crash logs yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 15, 
    backgroundColor: '#dbe9ff'  // pale light blue background
  },
  header: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    textAlign: 'center',
    color: '#333',
  },
  logItem: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    // Shadows for card-like effect
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 6,
    elevation: 6,
  },
  label: { 
    fontWeight: 'bold',
    color: '#222',
  },
  value: { 
    marginBottom: 5,
    color: '#555',
  },
});
