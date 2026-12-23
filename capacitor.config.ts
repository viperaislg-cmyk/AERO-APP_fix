import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aero.dronecontroller',
  appName: 'AERO Drone Controller',
  webDir: 'dist',
  bundledWebRuntime: false,
  // The app is served from https://localhost in Capacitor 6.
  // The ESP32 access point uses ws://, so Android WebView must allow
  // this local mixed-content WebSocket during LAN development/testing.
  android: {
    allowMixedContent: true
  }
};

export default config;
