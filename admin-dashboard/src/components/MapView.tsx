import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface Location {
  latitude: number;
  longitude: number;
  count: number;
  uniqueDevices: number;
}

interface MapViewProps {
  locations: Location[];
}

export default function MapView({ locations }: MapViewProps) {
  // Default center (can be adjusted based on your primary audience)
  const defaultCenter: [number, number] = [20, 0]; // World view
  const defaultZoom = 2;

  return (
    <MapContainer
      center={defaultCenter}
      zoom={defaultZoom}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {locations.map((location, index) => {
        // Calculate radius based on count (more visits = larger circle)
        const radius = Math.max(5, Math.min(20, location.count * 2));

        // Calculate opacity based on unique devices
        const opacity = Math.max(0.3, Math.min(0.9, location.uniqueDevices / 10));

        return (
          <CircleMarker
            key={index}
            center={[location.latitude, location.longitude]}
            radius={radius}
            fillColor="#E74C3C"
            color="#C0392B"
            weight={1}
            opacity={opacity}
            fillOpacity={opacity * 0.6}
          >
            <Popup>
              <div style={{ padding: '5px' }}>
                <strong>Location Stats</strong>
                <br />
                📍 {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                <br />
                👥 {location.uniqueDevices} unique visitor(s)
                <br />
                📊 {location.count} total visit(s)
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
