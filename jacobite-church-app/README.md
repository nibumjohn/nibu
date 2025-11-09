# Jacobite Syrian Church Mobile App

A mobile application for **www.jacobitesyrianchurch.org** that provides easy access to the church website with automatic content updates.

## Features

- **WebView-Based**: Full access to the church website from your mobile device
- **Auto-Update Detection**: Automatically checks for website updates every 5 minutes
- **Smart Notifications**: Get notified when new content is available
- **Navigation Controls**: Easy back, forward, and refresh navigation
- **Offline Support**: View previously loaded pages even without internet
- **Customizable Settings**: Configure auto-refresh intervals and notifications
- **Cross-Platform**: Works on both iOS and Android

## Screenshots

The app includes:
- Home screen with embedded website
- Navigation bar with back/forward controls
- About page with app information
- Settings page for customization

## Technology Stack

- **React Native** - Mobile framework
- **Expo** - Development and build platform
- **TypeScript** - Type-safe JavaScript
- **React Native WebView** - Website rendering
- **AsyncStorage** - Local data persistence
- **Axios** - HTTP requests for update checking

## Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **iOS Simulator** (Mac only) or **Android Studio** (for testing)
- **Expo Go** app on your phone (for testing on real devices)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd nibu/jacobite-church-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

This will start the Expo development server. You'll see a QR code in your terminal.

### 4. Run on Device or Emulator

**On Physical Device:**
1. Install the **Expo Go** app from App Store (iOS) or Play Store (Android)
2. Scan the QR code with your phone's camera (iOS) or Expo Go app (Android)

**On iOS Simulator:**
```bash
npm run ios
```

**On Android Emulator:**
```bash
npm run android
```

## How It Works

### Auto-Update Mechanism

The app automatically checks for website updates using a smart hash-based system:

1. **Content Hashing**: When checking for updates, the app fetches the website HTML and generates a hash
2. **Comparison**: Compares the current hash with the previously stored hash
3. **Update Detection**: If hashes differ, new content is available
4. **User Notification**: Shows an alert asking if the user wants to refresh
5. **Configurable**: Check intervals can be set to 1, 5, 10, or 30 minutes

### Features Explained

#### Navigation Controls
- **Back Button (←)**: Navigate to previous page
- **Forward Button (→)**: Navigate to next page
- **Refresh Button (↻)**: Reload current page
- **Menu Button (☰)**: Access About page

#### Settings
- **Auto-Refresh**: Enable/disable automatic update checking
- **Update Notifications**: Enable/disable update alerts
- **Refresh Interval**: Choose how often to check (1, 5, 10, or 30 minutes)

## Project Structure

```
jacobite-church-app/
├── app/
│   ├── _layout.tsx          # App navigation layout
│   ├── index.tsx            # Main screen with WebView
│   ├── about.tsx            # About page
│   └── settings.tsx         # Settings page
├── services/
│   └── ContentService.ts    # Update detection service
├── assets/                  # App icons and images
├── app.json                 # Expo configuration
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
└── README.md                # This file
```

## Configuration

### Update Website URL

To change the website URL, edit `app/index.tsx`:

```typescript
const WEBSITE_URL = 'https://www.jacobitesyrianchurch.org';
```

### Customize Branding

Edit `app.json` to change:
- App name
- Bundle identifier
- Colors
- Icons

### Adjust Colors

The app uses a brown color scheme (`#8B4513`). To change colors, update the StyleSheet in each component file.

## Building for Production

### Prerequisites for Building

1. Create an Expo account at https://expo.dev
2. Install EAS CLI:
```bash
npm install -g eas-cli
```

3. Log in to your Expo account:
```bash
eas login
```

### Configure EAS Build

```bash
eas build:configure
```

### Build for iOS

```bash
eas build --platform ios
```

### Build for Android

```bash
eas build --platform android
```

### Submit to App Stores

```bash
# Submit to Apple App Store
eas submit --platform ios

# Submit to Google Play Store
eas submit --platform android
```

## Publishing Updates

With Expo, you can push over-the-air (OTA) updates:

```bash
eas update
```

This allows you to update the app without going through app store review for JavaScript changes.

## Customization

### Add Custom Features

You can extend the app by:
1. Adding new screens in the `app/` directory
2. Creating new services in the `services/` directory
3. Updating the navigation in `app/_layout.tsx`

### Add Push Notifications

To add push notifications for updates:
1. Install expo-notifications: `npx expo install expo-notifications`
2. Configure push notification credentials
3. Update ContentService to trigger notifications

## Troubleshooting

### WebView Not Loading

If the website doesn't load:
1. Check your internet connection
2. Verify the website URL is correct
3. Check if the website allows embedding (some sites block iframes/webviews)
4. Look at the console logs for errors

### Update Detection Not Working

If updates aren't being detected:
1. Check Settings to ensure Auto-Refresh is enabled
2. Verify the refresh interval setting
3. Check console logs for errors
4. Try Force Refresh in settings

### iOS Build Issues

For iOS:
- Ensure you have valid Apple Developer credentials
- Check that bundle identifier is unique
- Verify iOS permissions are properly set

### Android Build Issues

For Android:
- Ensure package name is unique
- Check that all required permissions are declared
- Verify Android permissions in app.json

## API Reference

### ContentService

**checkForUpdates(url: string): Promise<boolean>**
- Checks if website content has changed
- Returns true if update is available

**getLastCheckTime(): Promise<Date | null>**
- Gets the last time updates were checked

**forceRefresh(): Promise<void>**
- Clears cached hashes to force update detection

**getSettings(): Promise<Settings>**
- Retrieves app settings

## Performance Optimization

The app is optimized for:
- Minimal data usage (only fetches website when needed)
- Fast loading with caching
- Efficient update checking
- Low battery consumption

## Security

- Uses HTTPS for secure connections
- Stores only non-sensitive data locally
- No user tracking or analytics
- Respects website security policies

## Support

For issues or questions:
1. Check this README
2. Review the Troubleshooting section
3. Check Expo documentation at https://docs.expo.dev
4. Contact the development team

## Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - Feel free to use and modify for your needs.

## Future Enhancements

Planned features:
- [ ] Push notifications for updates
- [ ] Offline page caching
- [ ] Share functionality
- [ ] Bookmark favorite pages
- [ ] Dark mode support
- [ ] Multiple language support
- [ ] Event calendar integration
- [ ] Prayer times
- [ ] Donation integration

## Contact

**Jacobite Syrian Church**
Website: www.jacobitesyrianchurch.org

---

**Built with ❤️ for the Jacobite Syrian Church community**
