# Assets Directory

This directory should contain the app icons and splash screens.

## Required Assets

You need to add the following files:

1. **icon.png** (1024x1024 px)
   - Main app icon
   - Used for both iOS and Android

2. **adaptive-icon.png** (1024x1024 px)
   - Android adaptive icon foreground
   - Should have transparent background

3. **splash.png** (1284x2778 px)
   - Splash screen image
   - Displayed when app is loading

4. **favicon.png** (48x48 px)
   - Web app favicon
   - Used for PWA version

## Generating Assets

You can use tools like:
- https://www.appicon.co/ - Generate all required icons
- https://easyappicon.com/ - Create icons from a single image
- https://romannurik.github.io/AndroidAssetStudio/ - Android assets

## Design Guidelines

For the Jacobite Syrian Church app, consider:
- Church cross or logo
- Traditional church colors (browns, golds)
- Simple, recognizable design
- High contrast for visibility

## Temporary Solution

Until you add proper assets, the app will use Expo's default placeholder icons.

To add your icons:
1. Create or design your icon images
2. Export in the required sizes
3. Place them in this directory
4. Rebuild the app with `npm start`
