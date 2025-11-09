import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export class ContentService {
  private static LAST_HASH_KEY = 'lastContentHash';
  private static LAST_CHECK_KEY = 'lastCheckTime';

  /**
   * Generate a simple hash from a string
   */
  private static simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString();
  }

  /**
   * Check if the website content has been updated
   */
  static async checkForUpdates(url: string): Promise<boolean> {
    try {
      // Fetch the website content
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'JacobiteSyrianChurch-MobileApp/1.0',
        },
      });

      // Generate hash of the content
      const currentHash = this.simpleHash(response.data);

      // Get the last saved hash
      const lastHash = await AsyncStorage.getItem(this.LAST_HASH_KEY);

      // If this is the first check, save the hash and return false
      if (!lastHash) {
        await AsyncStorage.setItem(this.LAST_HASH_KEY, currentHash);
        await this.updateLastCheckTime();
        return false;
      }

      // Compare hashes
      const hasUpdate = currentHash !== lastHash;

      // If content has changed, update the stored hash
      if (hasUpdate) {
        await AsyncStorage.setItem(this.LAST_HASH_KEY, currentHash);
      }

      // Update last check time
      await this.updateLastCheckTime();

      return hasUpdate;
    } catch (error) {
      console.error('Error checking for updates:', error);
      return false;
    }
  }

  /**
   * Update the last check time
   */
  private static async updateLastCheckTime(): Promise<void> {
    const now = new Date().toISOString();
    await AsyncStorage.setItem(this.LAST_CHECK_KEY, now);
  }

  /**
   * Get the last time we checked for updates
   */
  static async getLastCheckTime(): Promise<Date | null> {
    try {
      const lastCheck = await AsyncStorage.getItem(this.LAST_CHECK_KEY);
      return lastCheck ? new Date(lastCheck) : null;
    } catch (error) {
      console.error('Error getting last check time:', error);
      return null;
    }
  }

  /**
   * Force refresh - clear the stored hash to trigger update detection
   */
  static async forceRefresh(): Promise<void> {
    await AsyncStorage.removeItem(this.LAST_HASH_KEY);
    await AsyncStorage.removeItem(this.LAST_CHECK_KEY);
  }

  /**
   * Get update check settings
   */
  static async getSettings(): Promise<{
    autoRefresh: boolean;
    notifications: boolean;
    refreshInterval: number;
  }> {
    try {
      const autoRefresh = await AsyncStorage.getItem('autoRefresh');
      const notifications = await AsyncStorage.getItem('notifications');
      const refreshInterval = await AsyncStorage.getItem('refreshInterval');

      return {
        autoRefresh: autoRefresh ? JSON.parse(autoRefresh) : true,
        notifications: notifications ? JSON.parse(notifications) : true,
        refreshInterval: refreshInterval ? parseInt(refreshInterval) : 5,
      };
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        autoRefresh: true,
        notifications: true,
        refreshInterval: 5,
      };
    }
  }
}
