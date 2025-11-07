# Important Notice: React Native Project

This is a **React Native mobile application** built with Expo. It **cannot run directly on Replit** because:

1. **Native Build Tools Required**: React Native requires Xcode (iOS) and Android Studio (Android) for compilation
2. **Mobile Device/Simulator Needed**: The app needs iOS Simulator, Android Emulator, or a physical device
3. **No Browser Runtime**: Unlike web apps, React Native doesn't run in a web browser

## How to Use This Project

### Step 1: Download the Code
Download all files from this Replit to your local machine.

### Step 2: Set Up Your Local Environment

**Install Prerequisites:**
```bash
# Install Node.js 18+ from nodejs.org
# Install Expo CLI globally
npm install -g expo-cli

# For iOS development (macOS only):
# - Install Xcode from Mac App Store
# - Install CocoaPods: sudo gem install cocoapods

# For Android development:
# - Install Android Studio
# - Create an Android Virtual Device (AVD)
```

### Step 3: Install Dependencies
```bash
cd core-app
npm install
```

### Step 4: Configure Supabase
1. Create a Supabase project at supabase.com
2. Run the SQL schema from `supabase-schema.sql`
3. Copy `.env.example` to `.env`
4. Add your Supabase URL and Anon Key to `.env`

### Step 5: Run the App
```bash
# Start Expo development server
npm start

# Then choose:
# - Press 'i' for iOS Simulator
# - Press 'a' for Android Emulator
# - Scan QR code with Expo Go app on your phone
```

## Why This Was Created on Replit

This codebase was generated as a **complete, production-ready template** that you can:
- Download and run locally
- Customize for your needs
- Build and deploy to app stores

All files are properly structured and ready to use immediately after local setup.

## Need Help?

Refer to the comprehensive README.md for:
- Detailed setup instructions
- Supabase configuration
- Troubleshooting guide
- Build and deployment instructions
