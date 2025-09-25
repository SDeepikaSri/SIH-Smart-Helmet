import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as Notifications from 'expo-notifications';
import LiveTrackingScreen from './screens/LiveTrackingScreen';
import LoginScreen from './screens/LoginScreen';
import Dashboard from './screens/Dashboard';
import CrashSimulator from './screens/CrashSimulator';
import AddEmergencyContactScreen from './screens/AddEmergencyContactScreen';
import CrashDetails from './screens/CrashDetails';
import EnhancedCrashSimulator from './screens/EnhancedCrashSimulator';
import CrashLogsScreen from './screens/CrashLogsScreen';

import { View, Text, Button, Image, Linking, ScrollView, StyleSheet } from 'react-native';

const Stack = createStackNavigator();



const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fefefe',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  photo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 12,
  },
  value: {
    fontSize: 16,
    marginBottom: 4,
  },
});

export default function App() {
  const navigationRef = useRef();

  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    });

    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Enable notifications permission to receive crash alerts.');
      }
    })();

    const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
      const data = response.notification.request.content.data;
      if (data.crashData) {
        navigationRef.current?.navigate('CrashDetails', { crashData: data.crashData });
      }
    });

    return () => {
      Notifications.removeNotificationSubscription(responseListener);
    };
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerTitleAlign: 'center' }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="CrashSimulator" component={CrashSimulator} />
        <Stack.Screen name="CrashDetails" component={CrashDetails} />
        <Stack.Screen name="LiveTracking" component={LiveTrackingScreen} />
        <Stack.Screen name="AddEmergencyContact" component={AddEmergencyContactScreen} />
        <Stack.Screen name="EnhancedCrashSimulator" component={EnhancedCrashSimulator} />
        <Stack.Screen name="CrashLogs" component={CrashLogsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
