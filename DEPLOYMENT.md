# Deployment Guide - OurSaints Location Tracker

Complete guide for deploying the mobile app, backend, and admin dashboard to production.

## 📋 Pre-Deployment Checklist

- [ ] MongoDB database ready (MongoDB Atlas recommended)
- [ ] Domain name configured (optional)
- [ ] SSL certificates (automatically handled by most hosting platforms)
- [ ] Expo account created (for mobile app)
- [ ] Backend hosting account (Railway, Render, DigitalOcean, etc.)
- [ ] Frontend hosting account (Vercel, Netlify, etc.)

## 🗄️ Step 1: Set Up MongoDB Atlas (Database)

### Create MongoDB Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account and new cluster
3. Choose cloud provider and region
4. Create database user
5. Whitelist IP addresses (0.0.0.0/0 for all IPs, or specific IPs)
6. Get connection string

Your connection string will look like:
```
mongodb+srv://username:password@cluster.mongodb.net/oursaints-locations
```

## 🔧 Step 2: Deploy Backend API

### Option A: Railway (Recommended - Easy & Free Tier)

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**
   ```bash
   railway login
   ```

3. **Initialize and Deploy**
   ```bash
   cd backend
   railway init
   railway up
   ```

4. **Set Environment Variables**
   ```bash
   railway variables set MONGODB_URI="your-mongodb-atlas-connection-string"
   railway variables set NODE_ENV="production"
   railway variables set CORS_ORIGIN="https://your-admin-dashboard-url.com"
   ```

5. **Get your backend URL**
   ```bash
   railway domain
   ```

### Option B: Render.com

1. Go to [Render.com](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `MONGODB_URI`
   - `NODE_ENV=production`
   - `CORS_ORIGIN`
   - `PORT=3001`

### Option C: DigitalOcean App Platform

1. Create new app
2. Select your repository
3. Choose backend folder
4. Set build and run commands
5. Add environment variables
6. Deploy

### Option D: Heroku

```bash
cd backend

# Login to Heroku
heroku login

# Create app
heroku create oursaints-backend

# Set environment variables
heroku config:set MONGODB_URI="your-connection-string"
heroku config:set NODE_ENV="production"

# Deploy
git push heroku main
```

## 🌐 Step 3: Deploy Admin Dashboard

### Option A: Vercel (Recommended - Easy & Free)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd admin-dashboard
   vercel
   ```

3. **Set Environment Variable**
   - Go to Vercel dashboard
   - Select your project
   - Settings → Environment Variables
   - Add: `VITE_API_URL=https://your-backend-url.com/api`

4. **Redeploy**
   ```bash
   vercel --prod
   ```

### Option B: Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy**
   ```bash
   cd admin-dashboard
   npm run build
   netlify deploy --prod --dir=dist
   ```

3. **Set Environment Variables**
   - Go to Netlify dashboard
   - Site settings → Environment variables
   - Add: `VITE_API_URL=https://your-backend-url.com/api`

### Option C: GitHub Pages

```bash
cd admin-dashboard

# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "vite build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 📱 Step 4: Deploy Mobile App

### Install EAS CLI

```bash
npm install -g eas-cli
```

### Configure EAS

```bash
cd mobile-app

# Login to Expo
eas login

# Configure project
eas build:configure
```

### Update API URL for Production

Edit `mobile-app/services/LocationService.ts`:

```typescript
const API_URL = 'https://your-backend-url.com/api';
```

### Build for iOS

```bash
# Create iOS build
eas build --platform ios

# Submit to App Store (requires Apple Developer account)
eas submit --platform ios
```

### Build for Android

```bash
# Create Android build
eas build --platform android

# Submit to Google Play (requires Google Play Developer account)
eas submit --platform android
```

### Alternative: Build APK for Direct Distribution

```bash
# Build APK (can be distributed directly)
eas build --platform android --profile preview

# Download the APK and share it
```

## 🔐 Step 5: Update CORS Settings

After deploying, update your backend CORS settings to only allow your deployed domains:

In `backend/src/server.ts` or via environment variable:

```typescript
app.use(cors({
  origin: [
    'https://your-admin-dashboard.vercel.app',
    'https://www.oursaints.org'
  ],
  credentials: true,
}));
```

Or set environment variable:
```
CORS_ORIGIN=https://your-admin-dashboard.vercel.app,https://www.oursaints.org
```

## 🧪 Step 6: Test Production Deployment

### Test Backend API

```bash
# Health check
curl https://your-backend-url.com/health

# Test location endpoint
curl -X POST https://your-backend-url.com/api/locations \
  -H "Content-Type: application/json" \
  -d '{
    "latitude": 40.7128,
    "longitude": -74.0060,
    "deviceInfo": {"deviceId": "test-device"}
  }'
```

### Test Admin Dashboard

1. Open https://your-admin-dashboard-url.com
2. Check if statistics load
3. Verify map displays correctly
4. Check recent visitors

### Test Mobile App

1. Install app on physical device
2. Grant location permissions
3. Send location to server
4. Verify location appears in admin dashboard

## 📊 Step 7: Monitoring & Maintenance

### Set Up Monitoring

1. **Backend Monitoring**
   - Use Railway/Render built-in metrics
   - Set up error tracking (Sentry)
   - Monitor MongoDB performance

2. **Uptime Monitoring**
   - Use UptimeRobot or similar
   - Monitor backend API endpoint
   - Set up alerts

3. **Database Maintenance**
   - MongoDB Atlas auto-backups
   - Monitor database size
   - Clean old locations regularly

### Backup Strategy

```bash
# Backup MongoDB (if self-hosted)
mongodump --uri="your-mongodb-uri" --out=/backup/location

# Restore
mongorestore --uri="your-mongodb-uri" /backup/location
```

## 🔄 Continuous Deployment

### Set Up Auto-Deploy

#### GitHub Actions for Backend

Create `.github/workflows/deploy-backend.yml`:

```yaml
name: Deploy Backend

on:
  push:
    branches: [main]
    paths:
      - 'backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

#### Vercel Auto-Deploy

Vercel automatically deploys on git push to main branch.

## 🚨 Troubleshooting

### Backend Won't Start

1. Check environment variables are set
2. Verify MongoDB connection string
3. Check logs in hosting platform
4. Ensure PORT is correctly configured

### Admin Dashboard Shows Error

1. Check VITE_API_URL is correct
2. Verify CORS settings on backend
3. Check browser console for errors
4. Test API endpoints directly

### Mobile App Can't Connect

1. Verify API_URL in LocationService.ts
2. Check backend CORS allows mobile requests
3. Ensure HTTPS is used in production
4. Test API with curl/Postman

## 📈 Scaling Considerations

### When You Need to Scale

- **Backend**: Use load balancer, multiple instances
- **Database**: MongoDB Atlas auto-scaling, read replicas
- **CDN**: Use Cloudflare for admin dashboard
- **Caching**: Implement Redis for analytics queries

## 💰 Cost Estimates (Monthly)

### Free Tier Setup
- MongoDB Atlas: Free (512 MB)
- Railway/Render: Free tier available
- Vercel/Netlify: Free for personal projects
- **Total: $0/month**

### Production Setup
- MongoDB Atlas: $9-57/month (shared cluster)
- Railway/Render: $5-20/month
- Vercel/Netlify: Free or $20/month pro
- **Total: ~$15-100/month**

## 🎯 Post-Deployment Checklist

- [ ] All three components deployed successfully
- [ ] Environment variables configured
- [ ] CORS settings updated
- [ ] Mobile app published to app stores
- [ ] SSL/HTTPS enabled
- [ ] Monitoring set up
- [ ] Backups configured
- [ ] Documentation updated with production URLs
- [ ] Test all features in production
- [ ] Set up analytics (Google Analytics, etc.)

## 📞 Support & Resources

- **Railway Docs**: https://docs.railway.app
- **Vercel Docs**: https://vercel.com/docs
- **Expo Docs**: https://docs.expo.dev
- **MongoDB Atlas**: https://docs.atlas.mongodb.com

---

**Deployment Complete! 🎉**

Your OurSaints Location Tracker is now live in production.
