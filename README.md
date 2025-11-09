# OurSaints Location Tracker

A comprehensive mobile location tracking system for www.oursaints.org consisting of:
- 📱 **React Native Mobile App** (iOS & Android)
- 🔧 **Backend API** (Node.js/Express/MongoDB)
- 📊 **Admin Dashboard** (React Web App)

Track where your mobile app visitors are coming from with real-time location analytics and visualization.

## 📁 Project Structure

```
oursaints-location-tracker/
├── mobile-app/           # React Native mobile application
│   ├── app/             # App screens and routing
│   ├── services/        # Location tracking service
│   └── package.json
├── backend/             # Node.js backend API
│   ├── src/
│   │   ├── controllers/ # Request handlers
│   │   ├── models/      # MongoDB schemas
│   │   ├── routes/      # API routes
│   │   └── middleware/  # Express middleware
│   └── package.json
├── admin-dashboard/     # React admin dashboard
│   ├── src/
│   │   ├── components/  # Dashboard components
│   │   └── services/    # API client
│   └── package.json
└── package.json         # Root workspace config
```

## 🚀 Features

### Mobile App
- ✅ Real-time location tracking
- ✅ Interactive map display
- ✅ Location permission handling
- ✅ Send location data to backend
- ✅ Cross-platform (iOS & Android)

### Backend API
- ✅ Location data collection
- ✅ MongoDB storage with TTL indexes
- ✅ Analytics endpoints
- ✅ Rate limiting
- ✅ CORS protection
- ✅ RESTful API design

### Admin Dashboard
- ✅ Real-time visitor analytics
- ✅ Interactive heatmap visualization
- ✅ Recent visitors list
- ✅ Statistics cards (total locations, unique devices, etc.)
- ✅ Auto-refresh every 30 seconds

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (v5.0 or higher)
- **Expo CLI** (for mobile development)
- **iOS Simulator** (Mac only) or **Android Studio** (for mobile testing)

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd nibu
```

### 2. Install All Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

Or install each component separately:

```bash
# Mobile app
cd mobile-app && npm install

# Backend
cd ../backend && npm install

# Admin dashboard
cd ../admin-dashboard && npm install
```

### 3. Configure Environment Variables

#### Backend (.env)

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/oursaints-locations
CORS_ORIGIN=http://localhost:3000,http://localhost:19006
```

#### Admin Dashboard (.env)

```bash
cd admin-dashboard
cp .env.example .env
```

Edit `admin-dashboard/.env`:

```env
VITE_API_URL=http://localhost:3001/api
```

### 4. Start MongoDB

Make sure MongoDB is running:

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Windows
net start MongoDB

# Or use MongoDB Atlas (cloud) and update MONGODB_URI in .env
```

## 🏃 Running the Applications

### Option 1: Run All Services Simultaneously

```bash
# Terminal 1 - Backend
npm run backend

# Terminal 2 - Admin Dashboard
npm run admin

# Terminal 3 - Mobile App
npm run mobile
```

### Option 2: Run Services Individually

#### Backend API

```bash
cd backend
npm run dev
```

Server will run on: http://localhost:3001

API endpoints:
- `POST /api/locations` - Save location data
- `GET /api/locations` - Get all locations
- `GET /api/analytics/summary` - Get analytics summary
- `GET /api/analytics/heatmap` - Get heatmap data
- `GET /api/analytics/recent-visitors` - Get recent visitors

#### Admin Dashboard

```bash
cd admin-dashboard
npm run dev
```

Dashboard will run on: http://localhost:3000

#### Mobile App

```bash
cd mobile-app
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on physical device

## 📱 Mobile App Usage

1. **Grant Location Permissions**: When you first open the app, grant location permissions
2. **View Current Location**: The home screen shows your current coordinates
3. **Send Location**: Tap "Send Location to Server" to save your location
4. **View on Map**: Tap "View on Map" to see your location on an interactive map

## 📊 Admin Dashboard Usage

The admin dashboard provides real-time analytics:

- **Statistics Cards**: Total locations, unique visitors, 24h/7d activity
- **Heatmap**: Visual representation of where visitors are located
- **Recent Visitors**: List of the most recent app users with their locations

## 🔌 API Endpoints

### Location Endpoints

```
POST   /api/locations              # Create location entry
GET    /api/locations              # Get all locations (paginated)
GET    /api/locations/device/:id   # Get locations by device
DELETE /api/locations/cleanup      # Delete old locations
```

### Analytics Endpoints

```
GET /api/analytics/summary         # Get analytics summary
GET /api/analytics/by-country      # Group locations by country
GET /api/analytics/recent-visitors # Get recent visitors
GET /api/analytics/heatmap         # Get heatmap data
```

### Example Request

```bash
# Send location data
curl -X POST http://localhost:3001/api/locations \
  -H "Content-Type: application/json" \
  -d '{
    "latitude": 40.7128,
    "longitude": -74.0060,
    "accuracy": 10,
    "timestamp": "2024-01-01T12:00:00Z",
    "deviceInfo": {
      "deviceId": "device-123",
      "platform": "ios",
      "appVersion": "1.0.0"
    }
  }'
```

## 📦 Building for Production

### Backend

```bash
cd backend
npm run build
npm start
```

### Admin Dashboard

```bash
cd admin-dashboard
npm run build
# Deploy the 'dist' folder to your hosting service
```

### Mobile App

```bash
cd mobile-app

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## 🌍 Deployment

### Backend Deployment (e.g., Heroku, Railway, DigitalOcean)

1. Set environment variables
2. Deploy backend code
3. Update `MONGODB_URI` to use MongoDB Atlas or your cloud database

### Admin Dashboard Deployment (e.g., Vercel, Netlify)

1. Connect your repository
2. Set build command: `cd admin-dashboard && npm run build`
3. Set output directory: `admin-dashboard/dist`
4. Add environment variable: `VITE_API_URL=https://your-backend-url.com/api`

### Mobile App Deployment

1. Create Expo account: https://expo.dev
2. Install EAS CLI: `npm install -g eas-cli`
3. Build and submit:

```bash
cd mobile-app
eas build --platform all
eas submit --platform all
```

## 🔒 Security Considerations

1. **API Rate Limiting**: Implemented to prevent abuse
2. **CORS Protection**: Configure allowed origins
3. **Data Retention**: Locations auto-delete after 1 year
4. **Environment Variables**: Never commit `.env` files
5. **HTTPS**: Use HTTPS in production
6. **Authentication**: Consider adding API keys or OAuth

## 🐛 Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
mongosh

# Or check the service
brew services list | grep mongodb
```

### Mobile App Can't Connect to Backend

Update the API URL in `mobile-app/services/LocationService.ts`:

```typescript
const API_URL = __DEV__
  ? 'http://YOUR_LOCAL_IP:3001/api'  // Use your machine's IP, not localhost
  : 'https://your-backend-url.com/api';
```

### Expo Location Permissions

Make sure location permissions are properly configured in `app.json`:
- iOS: `NSLocationWhenInUseUsageDescription`
- Android: `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`

## 📝 Configuration

### Update Backend API URL in Mobile App

Edit `mobile-app/services/LocationService.ts`:

```typescript
const API_URL = 'https://your-production-backend.com/api';
```

### Customize Map Default Center

Edit `admin-dashboard/src/components/MapView.tsx`:

```typescript
const defaultCenter: [number, number] = [YOUR_LAT, YOUR_LNG];
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 📞 Support

For issues and questions:
- Check the troubleshooting section
- Review API documentation
- Check MongoDB connection
- Verify environment variables

## 🎯 Next Steps

1. ✅ Set up the development environment
2. ✅ Run all three applications
3. ✅ Test location tracking on mobile
4. ✅ View analytics on dashboard
5. 🔜 Deploy to production
6. 🔜 Add authentication
7. 🔜 Add reverse geocoding (address lookup)
8. 🔜 Add export functionality (CSV, PDF reports)

---

**Built for www.oursaints.org** 🙏
