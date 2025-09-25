import React from 'react';
import { ScrollView, View, Text, Image, Button, Linking, StyleSheet, Alert } from 'react-native';

function CrashDetails({ route }) {
  const { crashData } = route.params;

  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${crashData.latitude},${crashData.longitude}`;
    Linking.openURL(url);
  };

  const makePhoneCall = (number) => {
    const phoneUrl = `tel:${number}`;
    Linking.canOpenURL(phoneUrl)
      .then((supported) => {
        if (!supported) {
          Alert.alert('Phone call not supported on this device');
        } else {
          return Linking.openURL(phoneUrl);
        }
      })
      .catch((err) => Alert.alert('Error', err.message));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.sosContainer}>
        <Button
          title="Call Ambulance"
          color="#d32f2f"
          onPress={() => makePhoneCall('108')}
        />
        <Button
          title="Call Police"
          color="#1976d2"
          onPress={() => makePhoneCall('100')}
        />
      </View>

      <Text style={styles.title}>Crash Details</Text>

      <View style={styles.card}>
        <Image source={{ uri: crashData.riderPhoto }} style={styles.photo} />
        <View style={styles.textContainer}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{crashData.riderName}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Location:</Text>
        <Text style={styles.value}>{crashData.latitude}, {crashData.longitude}</Text>
        <Button title="Open in Google Maps" onPress={openGoogleMaps} />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Speed:</Text>
        <Text style={styles.value}>{crashData.speed} km/h</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Impact Severity:</Text>
        <Text style={styles.value}>{crashData.impact}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Time:</Text>
        <Text style={styles.value}>{new Date(crashData.time).toLocaleString()}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#dbe9ff',
    alignItems: 'center',
  },
  sosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#003366',
  },
  card: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 6,
    alignItems: 'center',
  },
  photo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 12,
  },
  textContainer: {
    alignItems: 'center',
  },
  label: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 6,
    color: '#004080',
  },
  value: {
    fontSize: 18,
    color: '#222',
  },
});

export default CrashDetails;
