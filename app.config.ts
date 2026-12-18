import type { ExpoConfig } from 'expo/config';

/**
 * Glow Desk — ambient light / idle display for Android.
 *
 * Notes:
 * - `orientation: 'portrait'` locks the app to portrait. The layouts, the clock,
 *   the video background and the widget cards are all built for a portrait screen.
 * - The notification listener does NOT need a runtime permission entry here:
 *   the `NotificationListenerService` is declared inside the local Expo module
 *   (`modules/notification-listener`) and the user grants access through
 *   Settings → Notification access.
 * - Dark mode only: `userInterfaceStyle: 'dark'` is enforced app-wide by
 *   `expo-system-ui` (it sets night mode on the Android activity, so the app
 *   never follows the system light theme). Black splash keeps the OLED off on launch.
 */
const config: ExpoConfig = {
  name: 'Glow Desk',
  slug: 'glow-desk',
  version: '2.3.6',
  orientation: 'portrait',
  userInterfaceStyle: 'dark',
  backgroundColor: '#000000',
  scheme: 'glowdesk',
  icon: './assets/icon.png',
  android: {
    package: 'com.glowdesk.app',
    versionCode: 14,
    adaptiveIcon: {
      backgroundColor: '#000000',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  plugins: [
    'expo-dev-client',
    [
      'expo-navigation-bar',
      {
        hidden: true,
        // Light icons: the bar sits on the app's black background.
        style: 'light',
        enforceContrast: false,
      },
    ],
    'expo-system-ui',
    'expo-video',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#000000',
        image: './assets/splash-icon.png',
        imageWidth: 160,
      },
    ],
  ],
};

export default config;
