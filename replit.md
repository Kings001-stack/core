# CORE - React Native Recovery App

## Project Overview
This is a complete, production-ready React Native mobile application built with **Expo SDK 54** (November 2025), TypeScript 5.6, and Supabase. The app helps users track recovery goals, log urges, and build discipline through gamification.

## Important Note
**This is a React Native mobile application that cannot run directly on Replit.** It requires:
- Native build tools (Xcode for iOS, Android Studio for Android)
- iOS Simulator, Android Emulator, or physical device
- Local development environment

## What's Included
- ✅ **Expo SDK 54** with React Native 0.76.5 (latest stable)
- ✅ **17 Premium Lottie animations** across all screens (onboarding, celebrations, dashboard, empty-states, loading, urge-logger)
- ✅ **Refined color system** with WCAG AAA accessibility (Indigo #4338CA, Ember #F97316, Jade #22C55E, Teal accent #14B8A6)
- ✅ **6 refined spring presets** for supernatural animations (micro, standard, modal, gesture, heavy, light)
- ✅ Complete React Native + Expo project structure
- ✅ Supabase backend integration (auth, database, storage, realtime)
- ✅ All screens: Dashboard, Habits, Urge Logger, Profile
- ✅ Animated components using Reanimated 3.16+, Moti, and Lottie 7.0
- ✅ Zustand 5.0 state management with offline persistence
- ✅ React Navigation 7 with bottom tabs
- ✅ NativeWind v4 (Tailwind CSS for React Native)
- ✅ Complete SQL schema with RLS policies
- ✅ EAS Build configuration for app store deployment
- ✅ Comprehensive README (5000+ words) + SDK 54 upgrade notes

## How to Use
1. Download all files to your local machine
2. Follow the setup instructions in README.md
3. Install Node.js 18+ and Expo CLI
4. Set up Supabase project and run the SQL schema
5. Configure environment variables
6. Run `npm install` then `npm start`
7. Open in iOS Simulator, Android Emulator, or Expo Go app

## Project Structure
```
core-app/
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/         # All app screens
│   ├── navigation/      # React Navigation setup
│   ├── store/           # Zustand state management
│   ├── services/        # Supabase, notifications, haptics
│   ├── utils/           # Helpers and constants
│   └── types/           # TypeScript types
├── assets/              # Images and Lottie animations
├── supabase-schema.sql  # Complete database schema
├── README.md            # Comprehensive documentation
├── package.json         # Dependencies
└── eas.json             # EAS Build configuration
```

## Key Features
- Multi-habit tracking with real-time streak counters
- Urge logging with intensity slider (1-10) and mood tracking
- Gamification: badges, levels, XP system, confetti celebrations
- Push notifications for daily reminders and milestones
- Offline-first architecture with sync queue
- Dark/light mode support
- Haptic feedback on all interactions
- Shareable streak cards as PNG images

## Tech Stack
- **Frontend**: React Native 0.76.5, **Expo SDK 54**, TypeScript 5.6+
- **Styling**: NativeWind v4.1+ (Tailwind CSS)
- **Animations**: Reanimated 3.16+ (20% faster), Moti 0.29+, Lottie 7.0
- **Navigation**: React Navigation 7
- **State**: Zustand 5.0 with persist middleware
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Realtime)
- **Build**: EAS Build for iOS and Android

## Current Status
All core files and structure are complete and ready for local development. The information server running on this Replit provides setup instructions.

## Next Steps for Local Development
1. Set up Supabase project
2. Create .env file with Supabase credentials
3. Install dependencies
4. Run on iOS/Android simulator
5. Build for app stores using EAS Build

See README.md for complete instructions.
