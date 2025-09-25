import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// Simulated data: contacts who saved current user as emergency contact
const contactsWhoSavedMe = [
  { id: '1', name: 'Akshaya' },
  { id: '2', name: 'Varsha' },
  { id: '3', name: 'Yatin' },
];

// Simulated location coordinates for demo (normally from backend or GPS sharing)
const simulatedLocations = {
  '1': { latitude: 13.0827, longitude: 80.2707 },  // Chennai
  '2': { latitude: 11.0168, longitude: 76.9558 },  // Coimbatore
  '3': { latitude: 8.0883, longitude: 77.5385 },   // Kanyakumari
};

export default function LiveLocationScreen() {
  const [selectedContact, setSelectedContact] = useState(null);

  const selectContact = (contact) => {
    setSelectedContact(contact);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Contacts Who Added You as Emergency Contact</Text>

      <FlatList
        data={contactsWhoSavedMe}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.contactItem,
              selectedContact?.id === item.id && styles.selectedContact,
            ]}
            onPress={() => selectContact(item)}
          >
            <Text style={styles.contactName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      {selectedContact ? (
        <MapView
          style={styles.map}
          region={{
            latitude: simulatedLocations[selectedContact.id].latitude,
            longitude: simulatedLocations[selectedContact.id].longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          <Marker
            coordinate={{
              latitude: simulatedLocations[selectedContact.id].latitude,
              longitude: simulatedLocations[selectedContact.id].longitude,
            }}
            title={selectedContact.name}
          />
        </MapView>
      ) : (
        <Text style={styles.pickContactText}>Select a contact to view location</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#e6f2ff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#003366' },
  contactItem: {
    padding: 15,
    backgroundColor: '#ccdefe',
    marginBottom: 12,
    borderRadius: 10,
    shadowColor: '#003366',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
  selectedContact: {
    backgroundColor: '#5097e6',
  },
  contactName: { fontSize: 18, color: '#001a33' },
  map: {
    height: 260,
    marginTop: 25,
    borderRadius: 15,
  },
  pickContactText: {
    marginTop: 30,
    fontStyle: 'italic',
    fontSize: 16,
    color: '#004080',
  },
});
