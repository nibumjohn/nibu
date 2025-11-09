import { useState, useEffect } from 'react';
import MapView from './MapView';
import RecentVisitors from './RecentVisitors';
import StatsCards from './StatsCards';
import { fetchAnalyticsSummary, fetchHeatmapData, fetchRecentVisitors } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [heatmapData, setHeatmapData] = useState<any[]>([]);
  const [recentVisitors, setRecentVisitors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardData();

    // Refresh data every 30 seconds
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      setError(null);

      const [summaryData, heatmap, visitors] = await Promise.all([
        fetchAnalyticsSummary(),
        fetchHeatmapData(),
        fetchRecentVisitors(10),
      ]);

      setStats(summaryData);
      setHeatmapData(heatmap);
      setRecentVisitors(visitors);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div>
        <header className="header">
          <h1>🌍 OurSaints Location Analytics</h1>
          <p>www.oursaints.org - Visitor Location Tracking Dashboard</p>
        </header>
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <header className="header">
          <h1>🌍 OurSaints Location Analytics</h1>
          <p>www.oursaints.org - Visitor Location Tracking Dashboard</p>
        </header>
        <div className="error">
          <h2>Error Loading Dashboard</h2>
          <p>{error}</p>
          <p style={{ marginTop: 10, fontSize: 14 }}>
            Make sure the backend server is running on http://localhost:3001
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="header">
        <h1>🌍 OurSaints Location Analytics</h1>
        <p>www.oursaints.org - Visitor Location Tracking Dashboard</p>
      </header>

      <div className="dashboard">
        <StatsCards stats={stats} />

        <div className="map-container">
          <h2>📍 Visitor Location Heatmap</h2>
          <div className="map-wrapper">
            <MapView locations={heatmapData} />
          </div>
        </div>

        <RecentVisitors visitors={recentVisitors} />
      </div>
    </div>
  );
}
