import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function Dashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the Dashboard!</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('AddEmergencyContact')}
      >
        <MaterialIcons name="contacts" size={40} color="#4a90e2" />
        <Text style={styles.cardText}>Add Emergency Contact</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('LiveTracking')}
      >
        <FontAwesome5 name="map-marked-alt" size={40} color="#4a90e2" />
        <Text style={styles.cardText}>Live Location</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('CrashLogs')}
      >
        <MaterialIcons name="list-alt" size={40} color="#4a90e2" />
        <Text style={styles.cardText}>View Crash Logs</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: '#d32f2f' }]}
        onPress={() => navigation.navigate('EnhancedCrashSimulator')}
      >
        <MaterialIcons name="warning" size={40} color="#fff" />
        <Text style={[styles.cardText, { color: '#fff' }]}>Simulate Crash</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: '#dbe9ff' 
  },
  title: { 
    fontSize: 28, 
    marginBottom: 40, 
    color: '#333', 
    fontWeight: 'bold' 
  },
  card: {
    width: '90%',
    backgroundColor: 'white',
    paddingVertical: 25,
    marginVertical: 12,
    borderRadius: 15,
    // Shadows
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 10,
    elevation: 8,
    // Layout
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    fontSize: 20,
    color: '#4a90e2',
    fontWeight: '600',
    marginLeft: 15,
  },
});
