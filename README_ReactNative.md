# ESP32 MQTT Web Controller - React Native

A modern React Native mobile/web application to control multiple ESP32 devices via MQTT protocol with authentication and real-time communication.

**Author:** Shudipto Gain  
**License:** MIT License - Open source and free to use!

## 🌟 New Features

- ✅ **Add Multiple Devices** - Manage multiple ESP32 devices from one app
- ✅ **Device List Interface** - Clean list view with serial numbers
- ✅ **Individual Connection** - Connect each device independently
- ✅ **Per-Device Messaging** - Send messages to specific ESP32 devices
- ✅ **Real-time Status** - See connection status for each device
- ✅ **React Native** - Works on Android, iOS, and Web

## 📋 Requirements

### For Mobile (Android/iOS)

- Node.js 16 or higher
- npm or yarn
- React Native development environment
- Android Studio (for Android) or Xcode (for iOS)

### For Web (Easier to Start)

- Node.js 16 or higher
- npm or yarn
- Modern web browser

### For ESP32

- ESP32 board with WiFi
- Arduino IDE with ESP32 support
- PubSubClient library

## 🚀 Quick Start (Web Version)

### Step 1: Install Dependencies

Open PowerShell in the project folder and run:

```powershell
npm install
```

If you don't have npm, install Node.js from: https://nodejs.org/

### Step 2: Install Expo CLI

```powershell
npm install -g expo-cli
```

### Step 3: Run the Web App

```powershell
npx expo start --web
```

Or use:

```powershell
npm run web
```

The app will open in your default browser at `http://localhost:19006`

## 📱 How to Use the App

### 1. Add New Device

1. Click **"➕ Add New Device"** button
2. Enter your ESP32's unique **Device ID** (e.g., `ESP32_Device_001`)
3. Enter the **Password** you set in ESP32 code
4. Click **"Add Device"**

### 2. Connect to Device

1. Find your device in the list (shows serial number)
2. Click **"Connect"** button
3. Wait for authentication
4. Status will change to **🟢 Connected**

### 3. Send Messages

1. After connection, a message box appears
2. Type your message
3. Click **"Send to ESP32"**
4. Check your **ESP32 Serial Monitor** - message will appear there!
5. Response shows in the app

### 4. Manage Multiple Devices

- Add as many devices as you want
- Each device appears with a serial number (1, 2, 3...)
- Connect/disconnect independently
- Delete devices using the 🗑️ button

## 🔧 ESP32 Setup

### 1. Upload ESP32 Code

Use the same `esp32_mqtt_code.ino` file:

1. Open in Arduino IDE
2. Update WiFi credentials:

   ```cpp
   const char *ssid = "YOUR_WIFI_SSID";
   const char *password = "YOUR_WIFI_PASSWORD";
   ```

3. Set unique Client ID for each ESP32:

   ```cpp
   const char *device_client_id = "ESP32_Device_001";  // Change for each device
   const char *device_password = "esp32pass";
   ```

4. Upload to ESP32
5. Open Serial Monitor (115200 baud)

### 2. For Multiple ESP32 Devices

Simply change the Client ID for each device:

**Device 1:**

```cpp
const char *device_client_id = "ESP32_Device_001";
const char *device_password = "pass001";
```

**Device 2:**

```cpp
const char *device_client_id = "ESP32_Device_002";
const char *device_password = "pass002";
```

## 📂 Project Structure

```
Check MQTT/
├── App.js                     # Main React Native app
├── index.js                   # App entry point
├── index.html                 # HTML wrapper for web
├── package.json               # Dependencies
├── esp32_mqtt_code/
│   └── esp32_mqtt_code.ino   # ESP32 Arduino code
├── LICENSE                    # MIT License
└── README_ReactNative.md      # This file
```

## 🎨 App Interface Layout

```
┌─────────────────────────────────────┐
│   🔌 ESP32 MQTT Controller         │
│   By Shudipto Gain                  │
├─────────────────────────────────────┤
│  [➕ Add New Device]                │
├─────────────────────────────────────┤
│ ┌───────────────────────────────┐  │
│ │ 1  ESP32_Device_001           │  │
│ │    🟢 Connected    [Connect]  │  │
│ │                               │  │
│ │ Send Message to ESP32:        │  │
│ │ ┌───────────────────────────┐ │  │
│ │ │ Type message...           │ │  │
│ │ └───────────────────────────┘ │  │
│ │ [Send to ESP32]               │  │
│ │                               │  │
│ │ Response: ✅ Message sent!    │  │
│ └───────────────────────────────┘  │
│                                     │
│ ┌───────────────────────────────┐  │
│ │ 2  ESP32_Device_002           │  │
│ │    ⚪ Not Connected [Connect] │  │
│ └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

## 📱 Running on Mobile

### Android

1. Install Android Studio
2. Setup Android emulator or connect Android device
3. Run:
   ```powershell
   npx expo run:android
   ```

### iOS (Mac only)

1. Install Xcode
2. Setup iOS simulator
3. Run:
   ```powershell
   npx expo run:ios
   ```

## 🐛 Troubleshooting

### Dependencies Not Installing

```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

### Web App Won't Start

```powershell
# Install expo globally
npm install -g expo-cli

# Start with expo
npx expo start --web
```

### MQTT Connection Issues

- Check ESP32 is connected to WiFi
- Verify ESP32 Serial Monitor shows "connected!"
- Ensure Device ID matches exactly
- Check password is correct

### Device Not Appearing in List

- Click "Add New Device" first
- Fill both Device ID and Password
- Click "Add Device" to save

## 💡 Example Usage

### Adding Multiple Devices

1. **Add First Device:**

   - Device ID: `ESP32_Device_001`
   - Password: `pass001`
   - Click "Add Device"

2. **Add Second Device:**

   - Device ID: `ESP32_Device_002`
   - Password: `pass002`
   - Click "Add Device"

3. **Connect Both:**

   - Click "Connect" on Device 1
   - Click "Connect" on Device 2
   - Both show 🟢 Connected

4. **Send Messages:**
   - Type in Device 1's message box → Sends to ESP32 #1
   - Type in Device 2's message box → Sends to ESP32 #2
   - Each ESP32 receives only its own messages!

## 🎯 Use Cases

- **IoT Device Farm Management** - Control multiple ESP32 devices
- **Home Automation** - Manage different rooms/devices
- **Industrial Monitoring** - Connect to multiple sensors
- **Educational Projects** - Learn MQTT with multiple devices
- **Prototyping** - Test multiple ESP32 configurations

## 📝 Technical Details

### MQTT Topics per Device

- Authentication: `esp32/auth/{DeviceID}`
- Commands: `esp32/command/{DeviceID}`
- Status: `esp32/status/{DeviceID}`

### State Management

- Each device has independent connection state
- Messages stored per device
- Auto-updates serial numbers when devices deleted

### Security

- Password authentication per device
- Unique Client IDs prevent conflicts
- Secure WebSocket (WSS) for web connections

## 🆘 Support

If you need help:

1. Check ESP32 Serial Monitor for errors
2. Verify MQTT broker is accessible (broker.hivemq.com)
3. Ensure all Device IDs are unique
4. Check network connectivity

## 🔄 Migrating from HTML Version

The old `web_interface.html` is still available, but the React Native version offers:

- ✅ Better mobile support
- ✅ Multiple device management
- ✅ Cleaner interface
- ✅ Cross-platform (Android/iOS/Web)

---

**Created with ❤️ by Shudipto Gain**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this project for any purpose!
