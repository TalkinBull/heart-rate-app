# Heart Rate Monitor App

A simple iOS app to connect to Bluetooth Low Energy (BLE) heart rate monitors.

## Features
- Scan for nearby BLE heart rate monitors
- Connect to your device
- Display real-time heart rate data

## Prerequisites
- Node.js 18+ installed on your Mac
- Git installed on your Mac
- GitHub account (username: TalkinBull)
- Apple Developer account (free tier works for personal use)

## Quick Setup

### Step 1: Open Terminal on your Mac and run:

```bash
# Navigate to your projects folder
cd ~/Projects

# Clone the repo
git clone https://github.com/TalkinBull/heart-rate-app.git
cd heart-rate-app

# Install dependencies
npm install

# Add Capacitor iOS
npx cap add ios

# Sync web assets to iOS
npx cap sync ios
```

### Step 2: Set up GitHub repo
On your Mac, inside the project folder:

```bash
# Remove the cloned remote (we'll add your own)
git remote remove origin

# Create a new repo on GitHub (do this in browser first)
# Go to: https://github.com/new
# Name it: heart-rate-app
# Don't initialize with README

# Add your repo as remote
git remote add origin https://github.com/TalkinBull/heart-rate-app.git

# Push
git branch -M main
git push -u origin main
```

### Step 3: Set up Codemagic (Cloud Build)

1. Go to [codemagic.io](https://codemagic.io) and sign in with GitHub
2. Click **"Add application"**
3. Select **heart-rate-app** from your GitHub repos
4. Set build platform to **iOS**
5. Use the default settings — it should auto-detect Capacitor
6. Click **Finish**

### Step 4: Build and Install

1. In Codemagic, click **Start new build**
2. Select `main` branch and click **Start build**
3. Wait 5-10 minutes for the build to complete
4. Download the `.ipa` file from the build artifacts
5. Install on your iPhone:
   - Connect your iPhone to your Mac via USB
   - Open Xcode → Window → Devices and Simulators
   - Drag the `.ipa` onto your device

## Bluetooth Permissions

The app needs Bluetooth permission. On first launch, iOS will prompt you to allow Bluetooth access.

## Tested Heart Rate Monitors

The app uses the standard Heart Rate Service (UUID: 0x180D) which is supported by most BLE heart rate monitors including:
- Polar H10 / H9
- Wahoo TICKR
- Garmin HRM-Swim / HRM-Run
- Any ANT+ heart rate strap with BLE bridge

## Tech Stack

- React 18 + Vite
- Capacitor 6
- @capacitor-community/bluetooth-le
- Codemagic (cloud builds)
