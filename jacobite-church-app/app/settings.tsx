import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const router = useRouter();
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(5);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedAutoRefresh = await AsyncStorage.getItem('autoRefresh');
      const savedNotifications = await AsyncStorage.getItem('notifications');
      const savedInterval = await AsyncStorage.getItem('refreshInterval');

      if (savedAutoRefresh !== null) setAutoRefresh(JSON.parse(savedAutoRefresh));
      if (savedNotifications !== null) setNotifications(JSON.parse(savedNotifications));
      if (savedInterval !== null) setRefreshInterval(parseInt(savedInterval));
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveSettings = async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const toggleAutoRefresh = (value: boolean) => {
    setAutoRefresh(value);
    saveSettings('autoRefresh', value);
  };

  const toggleNotifications = (value: boolean) => {
    setNotifications(value);
    saveSettings('notifications', value);
  };

  const changeRefreshInterval = (minutes: number) => {
    setRefreshInterval(minutes);
    saveSettings('refreshInterval', minutes);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>App Settings</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Content Updates</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Auto-Refresh</Text>
              <Text style={styles.settingDescription}>
                Automatically check for website updates
              </Text>
            </View>
            <Switch
              value={autoRefresh}
              onValueChange={toggleAutoRefresh}
              trackColor={{ false: '#ccc', true: '#8B4513' }}
              thumbColor={autoRefresh ? '#fff' : '#f4f3f4'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Update Notifications</Text>
              <Text style={styles.settingDescription}>
                Get notified when new content is available
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={toggleNotifications}
              trackColor={{ false: '#ccc', true: '#8B4513' }}
              thumbColor={notifications ? '#fff' : '#f4f3f4'}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Refresh Interval</Text>
          <Text style={styles.description}>
            How often the app checks for updates
          </Text>

          <View style={styles.intervalButtons}>
            <TouchableOpacity
              style={[styles.intervalButton, refreshInterval === 1 && styles.intervalButtonActive]}
              onPress={() => changeRefreshInterval(1)}
            >
              <Text style={[styles.intervalButtonText, refreshInterval === 1 && styles.intervalButtonTextActive]}>
                1 min
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.intervalButton, refreshInterval === 5 && styles.intervalButtonActive]}
              onPress={() => changeRefreshInterval(5)}
            >
              <Text style={[styles.intervalButtonText, refreshInterval === 5 && styles.intervalButtonTextActive]}>
                5 min
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.intervalButton, refreshInterval === 10 && styles.intervalButtonActive]}
              onPress={() => changeRefreshInterval(10)}
            >
              <Text style={[styles.intervalButtonText, refreshInterval === 10 && styles.intervalButtonTextActive]}>
                10 min
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.intervalButton, refreshInterval === 30 && styles.intervalButtonActive]}
              onPress={() => changeRefreshInterval(30)}
            >
              <Text style={[styles.intervalButtonText, refreshInterval === 30 && styles.intervalButtonTextActive]}>
                30 min
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.infoText}>Version: 1.0.0</Text>
          <Text style={styles.infoText}>
            This app provides mobile access to www.jacobitesyrianchurch.org
          </Text>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8B4513',
    textAlign: 'center',
    marginBottom: 30,
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 15,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 10,
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  settingDescription: {
    fontSize: 13,
    color: '#666',
  },
  intervalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  intervalButton: {
    flex: 1,
    padding: 12,
    marginHorizontal: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f0f0f0',
  },
  intervalButtonActive: {
    backgroundColor: '#8B4513',
    borderColor: '#8B4513',
  },
  intervalButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  intervalButtonTextActive: {
    color: '#fff',
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  backButton: {
    backgroundColor: '#8B4513',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
