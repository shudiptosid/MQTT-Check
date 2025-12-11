/*
 * ESP32 MQTT Web Controller
 * Author: Shudipto Gain
 * License: MIT License
 *
 * Copyright (c) 2025 Shudipto Gain
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 */

#include <WiFi.h>
#include <PubSubClient.h>

// WiFi credentials
const char *ssid = "YOUR_WIFI_SSID";
const char *password = "YOUR_WIFI_PASSWORD";

// MQTT Broker settings
const char *mqtt_server = "broker.hivemq.com"; // Free public MQTT broker
const int mqtt_port = 1883;

// Unique Client ID and Password for authentication
const char *device_client_id = "ESP32_Device_001"; // Change this for each ESP32
const char *device_password = "esp32pass";         // Change this password

// MQTT Topics
String auth_topic = "esp32/auth/" + String(device_client_id);
String command_topic = "esp32/command/" + String(device_client_id);
String status_topic = "esp32/status/" + String(device_client_id);

WiFiClient espClient;
PubSubClient client(espClient);

bool isAuthenticated = false;

void setup()
{
    Serial.begin(115200);
    Serial.println("\n=== ESP32 MQTT Serial Monitor ===");

    // Connect to WiFi
    setup_wifi();

    // Setup MQTT
    client.setServer(mqtt_server, mqtt_port);
    client.setCallback(callback);
}

void setup_wifi()
{
    delay(10);
    Serial.println();
    Serial.print("Connecting to WiFi: ");
    Serial.println(ssid);

    WiFi.begin(ssid, password);

    while (WiFi.status() != WL_CONNECTED)
    {
        delay(500);
        Serial.print(".");
    }

    Serial.println();
    Serial.println("WiFi connected!");
    Serial.print("IP address: ");
    Serial.println(WiFi.localIP());
}

void callback(char *topic, byte *payload, unsigned int length)
{
    String message = "";
    for (int i = 0; i < length; i++)
    {
        message += (char)payload[i];
    }

    Serial.print("Message received on topic [");
    Serial.print(topic);
    Serial.print("]: ");
    Serial.println(message);

    // Handle authentication
    if (String(topic) == auth_topic)
    {
        if (message == device_password)
        {
            isAuthenticated = true;
            Serial.println("✓ Authentication successful!");
            client.publish(status_topic.c_str(), "AUTH_SUCCESS");
            
            // Send IP address to web interface
            String ipMsg = "IP:" + WiFi.localIP().toString();
            client.publish(status_topic.c_str(), ipMsg.c_str());
        }
        else
        {
            isAuthenticated = false;
            Serial.println("✗ Authentication failed!");
            client.publish(status_topic.c_str(), "AUTH_FAILED");
        }
    }

    // Handle commands (text messages)
    if (String(topic) == command_topic && isAuthenticated)
    {
        Serial.println("=================================");
        Serial.println("📩 Text from Web Interface:");
        Serial.println(message);
        Serial.println("=================================");

        // Send acknowledgment back
        String ack = "Received: " + message;
        client.publish(status_topic.c_str(), ack.c_str());
    }
}

void reconnect()
{
    while (!client.connected())
    {
        Serial.print("Connecting to MQTT broker...");

        // Generate a unique client ID for MQTT connection
        String clientId = "ESP32Client-";
        clientId += String(random(0xffff), HEX);

        if (client.connect(clientId.c_str()))
        {
            Serial.println("connected!");

            // Subscribe to topics
            client.subscribe(auth_topic.c_str());
            client.subscribe(command_topic.c_str());

            Serial.println("Subscribed to topics:");
            Serial.println("  - " + auth_topic);
            Serial.println("  - " + command_topic);

            // Publish online status
            client.publish(status_topic.c_str(), "ONLINE");
        }
        else
        {
            Serial.print("failed, rc=");
            Serial.print(client.state());
            Serial.println(" retrying in 5 seconds...");
            delay(5000);
        }
    }
}

void loop()
{
    if (!client.connected())
    {
        reconnect();
    }
    client.loop();
}
