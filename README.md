# ESP32 MQTT Web Controller

A complete web application to control ESP32 via MQTT protocol with authentication and real-time communication.

**Author:** Shudipto Gain  
**License:** MIT License - Open source and free to use!

## 🌟 Features

- ✅ Secure authentication using Client ID and Password
- ✅ Real-time bidirectional communication between web interface and ESP32
- ✅ Messages sent from web appear in ESP32 Serial Monitor
- ✅ Beautiful, responsive web interface
- ✅ Uses free public MQTT broker (HiveMQ)

## 📋 Requirements

### Hardware

- ESP32 board
- USB cable for programming

### Software

- Arduino IDE (with ESP32 board support)
- Web browser (Chrome, Firefox, Edge, Safari)
- WiFi connection

### Arduino Libraries (Install via Library Manager)

1. **WiFi** (Built-in with ESP32)
2. **PubSubClient** by Nick O'Leary

## 🚀 Setup Instructions

### Step 1: Install ESP32 Board in Arduino IDE

1. Open Arduino IDE
2. Go to **File → Preferences**
3. Add this URL to "Additional Board Manager URLs":
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Go to **Tools → Board → Boards Manager**
5. Search for "esp32" and install "**esp32 by Espressif Systems**"

### Step 2: Install Required Library

1. Go to **Sketch → Include Library → Manage Libraries**
2. Search for "**PubSubClient**"
3. Install "**PubSubClient by Nick O'Leary**"

### Step 3: Configure ESP32 Code

1. Open `esp32_mqtt_code.ino` in Arduino IDE
2. Modify these lines with your WiFi credentials:

   ```cpp
   const char* ssid = "YOUR_WIFI_SSID";        // Your WiFi name
   const char* password = "YOUR_WIFI_PASSWORD"; // Your WiFi password
   ```

3. Set your unique Client ID and Password:

   ```cpp
   const char* device_client_id = "ESP32_Device_001";  // Your unique ID
   const char* device_password = "esp32pass";          // Your password
   ```

4. Select your ESP32 board: **Tools → Board → ESP32 Arduino → ESP32 Dev Module**
5. Select COM port: **Tools → Port → COM[X]**
6. Upload the code to ESP32

### Step 4: Monitor ESP32

1. Open Serial Monitor: **Tools → Serial Monitor**
2. Set baud rate to **115200**
3. You should see:
   ```
   === ESP32 MQTT Serial Monitor ===
   Connecting to WiFi: YourWiFi
   WiFi connected!
   IP address: 192.168.x.x
   Connecting to MQTT broker...connected!
   ```

### Step 5: Open Web Interface

1. Open `web_interface.html` in any web browser
2. You'll see two text boxes:
   - **Unique Client ID**: Enter the same ID you configured in ESP32 (e.g., `ESP32_Device_001`)
   - **Password**: Enter the password you set (e.g., `esp32pass`)
3. Click "**Connect to ESP32**"

### Step 6: Send Messages

1. After successful authentication, a text box will appear
2. Type any message in the text box
3. Click "**Send to ESP32**"
4. **Check your ESP32 Serial Monitor** - the message will appear there!

## 💡 How It Works

### Authentication Flow

1. Web interface connects to MQTT broker
2. Sends password to authentication topic: `esp32/auth/{ClientID}`
3. ESP32 validates the password
4. If correct, sends back "AUTH_SUCCESS"
5. Web interface enables the message sending feature

### Message Flow

1. User types message in web interface
2. Web publishes to: `esp32/command/{ClientID}`
3. ESP32 receives and displays in Serial Monitor
4. ESP32 sends acknowledgment to: `esp32/status/{ClientID}`
5. Web interface shows confirmation

### MQTT Topics Used

- `esp32/auth/{ClientID}` - Authentication
- `esp32/command/{ClientID}` - Commands/messages to ESP32
- `esp32/status/{ClientID}` - Status and responses from ESP32

## 🔧 Customization

### Change MQTT Broker

**In ESP32 code:**

```cpp
const char* mqtt_server = "broker.hivemq.com";
const int mqtt_port = 1883;
```

**In web interface (web_interface.html):**

```javascript
const MQTT_BROKER = "wss://broker.hivemq.com:8884/mqtt";
```

### Add Multiple ESP32 Devices

Simply change the Client ID for each device:

```cpp
// Device 1
const char* device_client_id = "ESP32_Device_001";

// Device 2
const char* device_client_id = "ESP32_Device_002";
```

## 🐛 Troubleshooting

### ESP32 Won't Connect to WiFi

- Double-check WiFi credentials
- Ensure WiFi is 2.4GHz (ESP32 doesn't support 5GHz)
- Check if ESP32 is in range

### MQTT Connection Failed

- Check internet connection
- Try restarting ESP32
- Verify MQTT broker is accessible (broker.hivemq.com)

### Authentication Failed

- Ensure Client ID matches exactly
- Check password is correct
- Verify ESP32 is connected and subscribed

### Messages Not Appearing in Serial Monitor

- Check Serial Monitor is open and set to 115200 baud
- Verify authentication was successful
- Check ESP32 is still connected (look for "connected" in Serial Monitor)

## 📱 Example Usage

1. **ESP32 Serial Monitor shows:**

   ```
   === ESP32 MQTT Serial Monitor ===
   WiFi connected!
   Connecting to MQTT broker...connected!
   ✓ Authentication successful!
   =================================
   📩 Text from Web Interface:
   Hello ESP32! This is a test message.
   =================================
   ```

2. **Web interface shows:**
   ```
   ✅ Authentication Successful!
   ✅ Message sent to ESP32!
   📥 Response from ESP32: Received: Hello ESP32! This is a test message.
   ```

## 🎯 Use Cases

- Remote control of ESP32 projects
- IoT device configuration via web
- Real-time monitoring and commands
- Home automation control panel
- Data logging and display

## 📝 Notes

- Free HiveMQ broker is used (no registration needed)
- All communication is through MQTT (lightweight protocol)
- WebSocket Secure (WSS) is used for web browser connection
- Each ESP32 needs a unique Client ID

## 🆘 Support

If you encounter issues:

1. Check Serial Monitor for error messages
2. Verify all credentials match
3. Ensure ESP32 has internet access
4. Test MQTT broker connectivity

---

**Created with ❤️ by Shudipto Gain**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this project for any purpose!
