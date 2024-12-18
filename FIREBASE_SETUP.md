# Firebase Setup Guide for PCOS Fitness App

This guide will help you set up Firebase backend services for the PCOS Fitness App.

## Prerequisites

- [Firebase CLI](https://firebase.google.com/docs/cli) installed globally
- A [Google Firebase](https://firebase.google.com/) account
- Node.js and npm installed

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Name your project (e.g., "pcos-fitness-app")
4. Enable Google Analytics (recommended)
5. Create the project

## Step 2: Configure Firebase Services

### Authentication
1. Go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** provider
3. Enable **Google** provider
4. Add your domain to authorized domains

### Firestore Database
1. Go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (we'll deploy security rules later)
4. Select your preferred location

### Storage
1. Go to **Storage**
2. Click **Get started**
3. Use default security rules (we'll deploy custom rules)

### Hosting
1. Go to **Hosting**
2. Click **Get started**
3. Follow the setup instructions

## Step 3: Get Firebase Configuration

1. Go to **Project Settings** → **General**
2. Scroll down to **Your apps**
3. Click **Add app** → **Web app**
4. Register your app with a name
5. Copy the Firebase configuration object

## Step 4: Environment Setup

1. Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## Step 5: Firebase CLI Setup

1. Login to Firebase CLI:
```bash
firebase login
```

2. Initialize Firebase in your project:
```bash
firebase init
```

Select the following services:
- ✅ Firestore: Configure security rules and indexes files for Firestore
- ✅ Hosting: Configure files for Firebase Hosting and (optionally) set up GitHub Action deploys
- ✅ Storage: Configure security rules file for Cloud Storage

3. Update `.firebaserc` with your project ID:
```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

## Step 6: Deploy Firebase Configuration

1. Deploy Firestore rules and indexes:
```bash
npm run deploy:firestore
```

2. Build and deploy to Firebase Hosting:
```bash
npm run deploy:hosting
```

## Step 7: Seed Database (Optional)

To populate the database with exercise and food data:

```bash
npm run seed
```

## Step 8: Test Your Setup

1. Start the development server:
```bash
npm run dev
```

2. Test authentication by creating an account
3. Verify data persistence in Firebase Console

## Production Deployment

For production deployment:

```bash
npm run deploy
```

This will:
1. Build the React app
2. Deploy to Firebase Hosting
3. Deploy Firestore rules and indexes
4. Deploy Storage rules

## Firebase Emulator (Development)

For local development with Firebase emulators:

```bash
npm run firebase:emulator
```

This runs local emulators for:
- Authentication
- Firestore
- Storage
- Hosting

## Security Rules

The app includes comprehensive security rules:

- **Firestore**: Users can only access their own data
- **Storage**: User-specific folders for profile and progress photos
- **Read-only** access to exercise and food databases

## Monitoring

Monitor your app in Firebase Console:
- **Analytics**: User engagement and app performance
- **Performance**: Real user metrics
- **Crashlytics**: Error reporting

## Support

For Firebase-specific issues, refer to:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)