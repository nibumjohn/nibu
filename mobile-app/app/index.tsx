import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { useState, useEffect } from 'react';
import { LocationService } from '../services/LocationService';

export default function HomeScreen() {
  const [location, setLocation] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tracking, setTracking] = useState(false);

  useEffect(() => {
    loadCurrentLocation();
  }, []);

  const loadCurrentLocation = async () => {
    try {
      setLoading(true);
      const loc = await LocationService.getCurrentLocation();
      setLocation(loc);
    } catch (error) {
      console.error('Error getting location:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartTracking = async () => {
    try {
      setTracking(true);
      await LocationService.trackAndSendLocation();
      await loadCurrentLocation();
    } catch (error) {
      console.error('Error tracking location:', error);
    } finally {
      setTracking(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to OurSaints</Text>
        <Text style={styles.subtitle}>www.oursaints.org</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Location Status</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#4A90E2" />
        ) : location ? (
          <View>
            <Text style={styles.locationText}>
              📍 Latitude: {location.coords.latitude.toFixed(6)}
            </Text>
            <Text style={styles.locationText}>
              📍 Longitude: {location.coords.longitude.toFixed(6)}
            </Text>
            <Text style={styles.locationText}>
              🎯 Accuracy: {location.coords.accuracy?.toFixed(2)}m
            </Text>
          </View>
        ) : (
          <Text style={styles.errorText}>Unable to get location</Text>
        )}
      </View>

      <TouchableOpacity
        style={[styles.button, tracking && styles.buttonDisabled]}
        onPress={handleStartTracking}
        disabled={tracking}
      >
        {tracking ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>📤 Send Location to Server</Text>
        )}
      </TouchableOpacity>

      <Link href="/location" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>🗺️ View on Map</Text>
        </TouchableOpacity>
      </Link>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>About Location Tracking</Text>
        <Text style={styles.infoText}>
          This app tracks your location to help understand where our visitors are coming from.
          Your location data is sent securely to our server for analytics purposes.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4A90E2',
    padding: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  locationText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  errorText: {
    fontSize: 16,
    color: '#E74C3C',
  },
  button: {
    backgroundColor: '#4A90E2',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#95C4ED',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#E8F4F8',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2C3E50',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
});
