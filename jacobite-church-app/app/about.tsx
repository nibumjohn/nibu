import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useRouter } from 'expo-router';

export default function AboutScreen() {
  const router = useRouter();

  const openWebsite = () => {
    Linking.openURL('https://www.jacobitesyrianchurch.org');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Jacobite Syrian Church</Text>
        <Text style={styles.subtitle}>Mobile Application</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About This App</Text>
          <Text style={styles.text}>
            This mobile application provides easy access to the Jacobite Syrian Church website.
            Stay connected with the latest updates, news, and information from the church.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <Text style={styles.bulletPoint}>• Access full website content on your mobile device</Text>
          <Text style={styles.bulletPoint}>• Auto-refresh to get latest updates</Text>
          <Text style={styles.bulletPoint}>• Easy navigation with back/forward buttons</Text>
          <Text style={styles.bulletPoint}>• Offline support for previously visited pages</Text>
          <Text style={styles.bulletPoint}>• Notification when new content is available</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Website</Text>
          <TouchableOpacity onPress={openWebsite}>
            <Text style={styles.link}>www.jacobitesyrianchurch.org</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <Text style={styles.text}>Version: 1.0.0</Text>
          <Text style={styles.text}>Last Updated: {new Date().toLocaleDateString()}</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/settings')}
        >
          <Text style={styles.buttonText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Back to Home</Text>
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
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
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
  text: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 5,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#333',
    lineHeight: 28,
  },
  link: {
    fontSize: 16,
    color: '#4A90E2',
    textDecorationLine: 'underline',
  },
  button: {
    backgroundColor: '#8B4513',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10,
  },
  backButton: {
    backgroundColor: '#A0522D',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
