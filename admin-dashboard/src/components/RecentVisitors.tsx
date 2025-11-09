import { formatDistanceToNow } from 'date-fns';

interface Visitor {
  _id: string;
  lastSeen: string;
  location: {
    latitude: number;
    longitude: number;
  };
  deviceInfo: {
    deviceName?: string;
    platform?: string;
  };
  address?: {
    city?: string;
    country?: string;
  };
}

interface RecentVisitorsProps {
  visitors: Visitor[];
}

export default function RecentVisitors({ visitors }: RecentVisitorsProps) {
  const getPlatformIcon = (platform?: string) => {
    switch (platform) {
      case 'ios':
        return '📱';
      case 'android':
        return '🤖';
      case 'web':
        return '🌐';
      default:
        return '📱';
    }
  };

  return (
    <div className="recent-visitors">
      <h2>👥 Recent Visitors</h2>

      {visitors.length === 0 ? (
        <p style={{ color: '#999', textAlign: 'center', padding: 20 }}>
          No recent visitors yet
        </p>
      ) : (
        <div className="visitor-list">
          {visitors.map((visitor) => (
            <div key={visitor._id} className="visitor-item">
              <div className="visitor-icon">
                {getPlatformIcon(visitor.deviceInfo.platform)}
              </div>

              <div className="visitor-info">
                <h3>
                  {visitor.deviceInfo.deviceName || 'Unknown Device'}
                  {visitor.address?.city && ` - ${visitor.address.city}`}
                  {visitor.address?.country && `, ${visitor.address.country}`}
                </h3>
                <p>
                  📍 {visitor.location.latitude.toFixed(4)}, {visitor.location.longitude.toFixed(4)}
                  {visitor.deviceInfo.platform && ` • ${visitor.deviceInfo.platform}`}
                </p>
              </div>

              <div className="visitor-time">
                {formatDistanceToNow(new Date(visitor.lastSeen), { addSuffix: true })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
