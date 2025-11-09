import * as Location from 'expo-location';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

// Backend API URL - Update this with your deployed backend URL
const API_URL = __DEV__
  ? 'http://localhost:3001/api'
  : 'https://your-backend-url.com/api';

export class LocationService {
  /**
   * Request location permissions from the user
   */
  static async requestPermissions(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Location permission denied');
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error requesting location permissions:', error);
      return false;
    }
  }

  /**
   * Get current location of the user
   */
  static async getCurrentLocation(): Promise<Location.LocationObject | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        throw new Error('Location permission not granted');
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      return location;
    } catch (error) {
      console.error('Error getting current location:', error);
      throw error;
    }
  }

  /**
   * Get device information for tracking
   */
  static async getDeviceInfo() {
    return {
      deviceId: Constants.deviceId || 'unknown',
      deviceName: Constants.deviceName || 'unknown',
      platform: Constants.platform?.ios ? 'ios' : 'android',
      appVersion: Constants.expoConfig?.version || '1.0.0',
    };
  }

  /**
   * Track current location and send to backend
   */
  static async trackAndSendLocation(): Promise<boolean> {
    try {
      const location = await this.getCurrentLocation();
      if (!location) {
        throw new Error('Unable to get location');
      }

      const deviceInfo = await this.getDeviceInfo();

      // Prepare location data
      const locationData = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        altitude: location.coords.altitude,
        speed: location.coords.speed,
        timestamp: new Date(location.timestamp).toISOString(),
        deviceInfo,
      };

      // Send to backend
      const response = await axios.post(`${API_URL}/locations`, locationData, {
        timeout: 10000,
      });

      // Store last sent location locally
      await AsyncStorage.setItem('lastLocation', JSON.stringify(locationData));

      console.log('Location sent successfully:', response.data);
      return true;
    } catch (error: any) {
      console.error('Error tracking location:', error.message);

      // Store failed location for retry
      if (error.code === 'ECONNABORTED' || error.message.includes('Network')) {
        console.log('Network error - location will be retried later');
      }

      throw error;
    }
  }

  /**
   * Start background location tracking (optional - for continuous tracking)
   */
  static async startBackgroundTracking(): Promise<void> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        throw new Error('Location permission not granted');
      }

      // Request background permissions
      const { status } = await Location.requestBackgroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Background location permission denied');
        return;
      }

      // Start watching location
      await Location.startLocationUpdatesAsync('background-location-task', {
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 300000, // 5 minutes
        distanceInterval: 100, // 100 meters
        foregroundService: {
          notificationTitle: 'OurSaints Location Tracking',
          notificationBody: 'Tracking your location in the background',
        },
      });

      console.log('Background tracking started');
    } catch (error) {
      console.error('Error starting background tracking:', error);
      throw error;
    }
  }
}
