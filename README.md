# 🏗️ Smart Field Survey & Inspection App

A powerful React Native mobile application designed for civil engineers, site inspectors, and surveyors to easily document field inspections with photographic evidence, GPS coordinates, and representative contacts.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)

## ✨ Key Features

- **📸 Camera Module:** Capture high-quality site photos directly within the app and auto-timestamp them.
- **📍 GPS Location Tracking:** Pinpoint the exact location of the inspection using device GPS (Latitude, Longitude, and Accuracy radius).
- **📋 Clipboard Integration:** Quickly paste extensive field notes and remarks directly into the survey draft.
- **👥 Contact Selector:** Link surveys to specific client representatives or site managers from your phone's address book.
- **🗂️ Local History Management:** View, search, and filter past surveys by priority. 
- **🔍 Detailed Preview:** Review all collected data in a clean, comprehensive modal before submitting the final report.

## 🚀 Tech Stack

- **Framework:** React Native
- **Platform:** Expo (SDK 54)
- **Routing:** expo-router (File-based navigation)
- **State Management:** React Context API
- **Language:** JavaScript & TypeScript

## 📱 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ankit-kumar17/smart-field-survey-app.git
   cd smart-field-survey-app/survey
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - Download the **Expo Go** app on your iOS or Android device.
   - Scan the QR code presented in your terminal or browser.

## 📂 Project Structure

```text
survey/
├── app/                  # Application screens (Routing)
│   ├── (tabs)/           # Bottom tab navigation screens
│   ├── camera.jsx        # Camera module screen
│   ├── location.jsx      # GPS fetch screen
│   ├── contacts.jsx      # Contact picker screen
│   ├── clipboard.jsx     # Notes input screen
│   └── settings.jsx      # App settings
├── components/           # Reusable UI components (Buttons, Cards, Modals)
├── context/              # SurveyContext for global state management
└── assets/               # Images, fonts, and icons
```

## 👨‍💻 Developer Information

- **Developer:** Ankit Kumar
- **Roll Number:** 2026CS88
- **Project:** React Native Mini Project
