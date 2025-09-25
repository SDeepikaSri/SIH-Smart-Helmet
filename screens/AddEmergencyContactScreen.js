import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  TextInput,
  Keyboard,
} from 'react-native';
import * as Contacts from 'expo-contacts';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@emergency_contacts';

export default function AddEmergencyContactScreen() {
  const [phoneContacts, setPhoneContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    loadEmergencyContacts();
    fetchAllDeviceContacts();
  }, []);

  useEffect(() => {
    if (searchText === '') {
      setFilteredContacts(phoneContacts);
    } else {
      const lowerSearch = searchText.toLowerCase();
      setFilteredContacts(
        phoneContacts.filter((contact) =>
          contact.name.toLowerCase().includes(lowerSearch)
        )
      );
    }
  }, [searchText, phoneContacts]);

  const loadEmergencyContacts = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setEmergencyContacts(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed loading emergency contacts', e);
    }
  };

  const saveEmergencyContacts = async (contacts) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    } catch (e) {
      console.warn('Failed saving emergency contacts', e);
    }
  };

  const fetchAllDeviceContacts = async () => {
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Cannot access contacts without permission.');
        return;
      }
      let allContacts = [];
      let pageOffset = 0;
      const pageSize = 100;
      while (true) {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.PhoneNumbers],
          pageSize,
          pageOffset,
        });
        if (data.length === 0) break;
        allContacts = allContacts.concat(data);
        pageOffset += data.length;
      }
      const filtered = allContacts.filter(
        (contact) => contact.phoneNumbers && contact.phoneNumbers.length > 0
      );
      setPhoneContacts(filtered);
      setFilteredContacts(filtered);
    } catch (e) {
      console.warn('Error fetching contacts', e);
    }
  };

  const addToEmergency = (contact) => {
    if (!emergencyContacts.find((c) => c.id === contact.id)) {
      const updated = [...emergencyContacts, contact];
      setEmergencyContacts(updated);
      saveEmergencyContacts(updated);
      Keyboard.dismiss();
      setSearchText('');
    } else {
      Alert.alert('Already Added', `${contact.name} is already an emergency contact`);
    }
  };

  const renderContactItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.listItem}>{item.name}</Text>
      <Button title="Add" onPress={() => addToEmergency(item)} />
    </View>
  );

  const renderEmergencyItem = ({ item }) => <Text style={styles.listItem}>{item.name}</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Emergency Contacts</Text>
      <FlatList
        data={emergencyContacts}
        keyExtractor={(item) => item.id}
        renderItem={renderEmergencyItem}
        ListEmptyComponent={<Text>No emergency contacts added yet.</Text>}
        style={styles.list}
      />

      <Text style={styles.header}>Add From Phone Contacts</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Search contacts..."
        value={searchText}
        onChangeText={(text) => setSearchText(text)}
        clearButtonMode="while-editing"
      />
      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContactItem}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#e9eff5' },
  header: { fontSize: 24, fontWeight: 'bold', marginVertical: 15, color: '#120d6e' },
  list: { maxHeight: 320 },
  listItem: {
    fontSize: 18,
    paddingVertical: 14,
    color: '#313131',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 1, height: 3 },
    shadowRadius: 4,
    elevation: 4,
  },
  searchInput: {
    borderColor: '#bbb',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 15,
    backgroundColor: 'white',
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },
});
