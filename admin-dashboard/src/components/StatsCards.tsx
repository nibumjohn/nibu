interface StatsCardsProps {
  stats: {
    totalLocations: number;
    uniqueDevices: number;
    last24Hours: number;
    last7Days: number;
  } | null;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  if (!stats) return null;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-label">Total Locations</div>
        <div className="stat-value">{stats.totalLocations.toLocaleString()}</div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">👥</div>
        <div className="stat-label">Unique Visitors</div>
        <div className="stat-value">{stats.uniqueDevices.toLocaleString()}</div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">📅</div>
        <div className="stat-label">Last 24 Hours</div>
        <div className="stat-value">{stats.last24Hours.toLocaleString()}</div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">📈</div>
        <div className="stat-label">Last 7 Days</div>
        <div className="stat-value">{stats.last7Days.toLocaleString()}</div>
      </div>
    </div>
  );
}
