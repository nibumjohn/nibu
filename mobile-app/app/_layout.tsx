import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { LocationService } from '../services/LocationService';

export default function RootLayout() {
  useEffect(() => {
    // Initialize location tracking when app starts
    LocationService.requestPermissions();
  }, []);

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'OurSaints',
          headerStyle: {
            backgroundColor: '#4A90E2',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
      <Stack.Screen
        name="location"
        options={{
          title: 'My Location',
          headerStyle: {
            backgroundColor: '#4A90E2',
          },
          headerTintColor: '#fff',
        }}
      />
    </Stack>
  );
}
