/*
 * ESP32 MQTT Web Controller - React App
 * Author: Shudipto Gain
 * License: MIT License
 *
 * Copyright (c) 2025 Shudipto Gain
 */

import React, { useState } from "react";
import mqtt from "mqtt";
import "./App.css";

const App = () => {
  const [devices, setDevices] = useState([]);
  const [showAddDevice, setShowAddDevice] = useState(false);
  const [newDeviceId, setNewDeviceId] = useState("");
  const [newDevicePass, setNewDevicePass] = useState("");

  // MQTT Configuration
  const MQTT_BROKER = "wss://broker.hivemq.com:8884/mqtt";

  const addDevice = () => {
    if (!newDeviceId.trim() || !newDevicePass.trim()) {
      alert("Please enter both Device ID and Password");
      return;
    }

    const newDevice = {
      id: Date.now(),
      serialNo: devices.length + 1,
      deviceId: newDeviceId,
      password: newDevicePass,
      isConnected: false,
      client: null,
      message: "",
      response: "",
      ipAddress: null,
    };

    setDevices([...devices, newDevice]);
    setNewDeviceId("");
    setNewDevicePass("");
    setShowAddDevice(false);
  };

  const connectDevice = (deviceIndex) => {
    const device = devices[deviceIndex];

    // Create MQTT client
    const clientIdRandom =
      "WebClient-" + Math.random().toString(16).substr(2, 8);
    const client = mqtt.connect(MQTT_BROKER, {
      clientId: clientIdRandom,
      clean: true,
      connectTimeout: 4000,
      reconnectPeriod: 1000,
    });

    client.on("connect", () => {
      console.log("Connected to MQTT broker");

      // Subscribe to status topic
      const statusTopic = `esp32/status/${device.deviceId}`;
      client.subscribe(statusTopic, (err) => {
        if (!err) {
          // Send authentication
          const authTopic = `esp32/auth/${device.deviceId}`;
          client.publish(authTopic, device.password);
        }
      });
    });

    client.on("message", (topic, message) => {
      const msg = message.toString();
      console.log("Received:", topic, msg);

      if (msg === "AUTH_SUCCESS") {
        const updatedDevices = [...devices];
        updatedDevices[deviceIndex] = {
          ...updatedDevices[deviceIndex],
          isConnected: true,
          client: client,
          response: "✅ Connected Successfully!",
        };
        setDevices(updatedDevices);
        alert("Device connected successfully!");
      } else if (msg.startsWith("IP:")) {
        const ipAddress = msg.substring(3).trim();
        const updatedDevices = [...devices];
        updatedDevices[deviceIndex] = {
          ...updatedDevices[deviceIndex],
          ipAddress: ipAddress,
        };
        setDevices(updatedDevices);
      } else if (msg === "AUTH_FAILED") {
        alert("Authentication failed! Wrong password.");
        client.end();
      } else if (msg.startsWith("Received:")) {
        const updatedDevices = [...devices];
        updatedDevices[deviceIndex] = {
          ...updatedDevices[deviceIndex],
          response: msg,
        };
        setDevices(updatedDevices);
      }
    });

    client.on("error", (error) => {
      alert("Connection error: " + error.message);
    });
  };

  const sendMessage = (deviceIndex) => {
    setDevices((prevDevices) => {
      const device = prevDevices[deviceIndex];

      if (!device.message.trim()) {
        alert("Please enter a message");
        return prevDevices;
      }

      if (!device.isConnected || !device.client) {
        alert("Device not connected");
        return prevDevices;
      }

      const commandTopic = `esp32/command/${device.deviceId}`;
      device.client.publish(commandTopic, device.message, (err) => {
        if (!err) {
          setDevices((currentDevices) => {
            const updatedDevices = [...currentDevices];
            updatedDevices[deviceIndex] = {
              ...updatedDevices[deviceIndex],
              response: "✅ Message sent to ESP32!",
              message: "",
            };
            return updatedDevices;
          });
        } else {
          alert("Failed to send message");
        }
      });

      // Clear message immediately in UI
      const updatedDevices = [...prevDevices];
      updatedDevices[deviceIndex] = {
        ...updatedDevices[deviceIndex],
        message: "",
      };
      return updatedDevices;
    });
  };

  const updateDevice = (index, updates) => {
    setDevices((prevDevices) => {
      const updatedDevices = [...prevDevices];
      updatedDevices[index] = { ...updatedDevices[index], ...updates };
      return updatedDevices;
    });
  };

  const deleteDevice = (deviceIndex) => {
    if (!window.confirm("Are you sure you want to delete this device?")) {
      return;
    }

    const device = devices[deviceIndex];
    if (device.client) {
      device.client.end();
    }
    const updatedDevices = devices.filter((_, index) => index !== deviceIndex);
    // Update serial numbers
    updatedDevices.forEach((dev, idx) => {
      dev.serialNo = idx + 1;
    });
    setDevices(updatedDevices);
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1 className="header-title">🔌 ESP32 MQTT Controller</h1>
        <p className="header-subtitle">By Shudipto Gain</p>
      </div>

      {/* Add Device Button */}
      <button
        className="add-button"
        onClick={() => setShowAddDevice(!showAddDevice)}
      >
        {showAddDevice ? "✖ Cancel" : "➕ Add New Device"}
      </button>

      {/* Add Device Form */}
      {showAddDevice && (
        <div className="add-device-form">
          <h3 className="form-title">Add New ESP32 Device</h3>
          <input
            type="text"
            className="input"
            placeholder="Enter Device ID (e.g., ESP32_Device_001)"
            value={newDeviceId}
            onChange={(e) => setNewDeviceId(e.target.value)}
          />
          <input
            type="password"
            className="input"
            placeholder="Enter Password"
            value={newDevicePass}
            onChange={(e) => setNewDevicePass(e.target.value)}
          />
          <button className="submit-button" onClick={addDevice}>
            Add Device
          </button>
        </div>
      )}

      {/* Device List */}
      <div className="device-list">
        {devices.length === 0 ? (
          <div className="empty-state">
            <p className="empty-text">
              No devices added yet.
              <br />
              Click "Add New Device" to get started!
            </p>
          </div>
        ) : (
          devices.map((device, index) => (
            <div key={device.id} className="device-card">
              {/* Device Header Row */}
              <div className="device-header">
                <div className="device-header-left">
                  <div className="serial-no">{device.serialNo}</div>
                  <div className="device-info">
                    <div className="device-id">{device.deviceId}</div>
                    <div className="device-status">
                      {device.isConnected ? "🟢 Connected" : "⚪ Not Connected"}
                    </div>
                    {device.ipAddress && (
                      <div className="device-ip">📍 IP: {device.ipAddress}</div>
                    )}
                  </div>
                </div>

                {!device.isConnected && (
                  <button
                    className="connect-button"
                    onClick={() => connectDevice(index)}
                  >
                    Connect
                  </button>
                )}

                <button
                  className="delete-button"
                  onClick={() => deleteDevice(index)}
                >
                  🗑️
                </button>
              </div>

              {/* Message Section (Only show when connected) */}
              {device.isConnected && (
                <div className="message-section">
                  <label className="section-label">
                    Send Message to ESP32:
                  </label>
                  <textarea
                    className="message-input"
                    placeholder="Type your message here..."
                    value={device.message}
                    onChange={(e) => {
                      const newMessage = e.target.value;
                      setDevices((prevDevices) => {
                        const updatedDevices = [...prevDevices];
                        updatedDevices[index] = {
                          ...updatedDevices[index],
                          message: newMessage,
                        };
                        return updatedDevices;
                      });
                    }}
                  />
                  <button
                    className="send-button"
                    onClick={() => sendMessage(index)}
                  >
                    Send to ESP32
                  </button>

                  {device.response && (
                    <div className="response-box">
                      <div className="response-label">Response:</div>
                      <div className="response-text">{device.response}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;
