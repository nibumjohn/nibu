import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch analytics summary
 */
export const fetchAnalyticsSummary = async () => {
  try {
    const response = await api.get('/analytics/summary');
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching analytics summary:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch analytics summary');
  }
};

/**
 * Fetch heatmap data
 */
export const fetchHeatmapData = async (days: number = 30) => {
  try {
    const response = await api.get('/analytics/heatmap', {
      params: { days },
    });
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching heatmap data:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch heatmap data');
  }
};

/**
 * Fetch recent visitors
 */
export const fetchRecentVisitors = async (limit: number = 20) => {
  try {
    const response = await api.get('/analytics/recent-visitors', {
      params: { limit },
    });
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching recent visitors:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch recent visitors');
  }
};

/**
 * Fetch locations by country
 */
export const fetchLocationsByCountry = async () => {
  try {
    const response = await api.get('/analytics/by-country');
    return response.data.data;
  } catch (error: any) {
    console.error('Error fetching locations by country:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch country data');
  }
};

/**
 * Fetch all locations
 */
export const fetchLocations = async (page: number = 1, limit: number = 50) => {
  try {
    const response = await api.get('/locations', {
      params: { page, limit },
    });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching locations:', error);
    throw new Error(error.response?.data?.error || 'Failed to fetch locations');
  }
};

export default api;
