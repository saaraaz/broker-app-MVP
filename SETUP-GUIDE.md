# Eivan Properties App - Quick Setup

Get the Eivan Properties mobile app running on Mac (iOS simulator and iPhone).

## 📋 Prerequisites

- [ ] **macOS** (10.15+)
- [ ] **Admin access**
- [ ] **5GB free space**

## 🛠 Install Required Software

### 1. Node.js

```bash
# Check if installed
node --version

# If not installed: Download from https://nodejs.org/ (LTS version)
```

### 2. Expo CLI

```bash
npm install -g @expo/cli
npx expo --version
```

### 3. For iPhone Testing

- [ ] Download **"Expo Go"** app from App Store

### 4. For Mac Simulator Testing

- [ ] Download **Xcode** from Mac App Store (~10GB)

## 📱 Run the App

### 1. Clone & Setup

```bash
git clone https://github.com/saaraaz/eivan-app.git
cd eivan-app
npm install
```

### 2. Start the App

#### Option A: iPhone (Easiest)

```bash
npx expo start
# Scan QR code with iPhone Camera or Expo Go app
```

#### Option B: Mac Simulator

```bash
npx expo start
# Press 'i' to open iOS Simulator
```

## ✅ Test These Features

- [ ] Property listings load with images
- [ ] Search bar works (try "Downtown Dubai")
- [ ] Filter buttons work (Price, Property Type, etc.)
- [ ] Map/List toggle button (bottom center)
- [ ] Properties show on map
- [ ] Sort options work (Featured, Newest, Price)

## 📞 Help

**Common fixes:**

```bash
# Clear cache if issues
npx expo start --clear

# Reinstall dependencies
rm -rf node_modules && npm install
```

**Need help?** Contact the dev team or check the GitHub repo issues.
