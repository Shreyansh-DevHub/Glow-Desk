import React, { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { BackHandler, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AmbientScreen } from './screens/AmbientScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { SettingsProvider, useSettings } from './store/settings';

type Screen = 'ambient' | 'settings' | 'onboarding';

function Root() {
  const { settings, ready, updateNotifications } = useSettings();
  const [screen, setScreen] = useState<Screen>('ambient');
  // Where the onboarding screen returns to (first launch vs. opened from Settings).
  const [returnTo, setReturnTo] = useState<Screen>('ambient');
  const routed = useRef(false);

  // Back always steps back one screen: Settings → display, onboarding → where it
  // came from. Only the display screen itself lets Android close the app.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'settings') {
        setScreen('ambient');
        return true;
      }
      if (screen === 'onboarding') {
        setScreen(returnTo);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [screen, returnTo]);

  // First launch: explain notification access once, then never interrupt again.
  useEffect(() => {
    if (!ready || routed.current) return;
    routed.current = true;
    if (settings.notifications.enabled && !settings.notifications.promptSeen) {
      setScreen('onboarding');
    }
  }, [ready, settings.notifications.enabled, settings.notifications.promptSeen]);

  if (!ready) {
    // Matches the splash colour: no white flash on a dark room.
    return <View style={styles.root} />;
  }

  return (
    <View style={styles.root}>
      <StatusBar hidden={screen === 'ambient'} style="light" />

      {/* Kept mounted under every screen: Settings blurs it as its background,
          and it pauses its animation clock while another screen covers it. */}
      <View style={StyleSheet.absoluteFill}>
        <AmbientScreen
          visible={screen === 'ambient'}
          onOpenSettings={() => setScreen('settings')}
        />
      </View>

      {screen === 'settings' ? (
        <SettingsScreen
          onBack={() => setScreen('ambient')}
          onOpenOnboarding={() => {
            setReturnTo('settings');
            setScreen('onboarding');
          }}
        />
      ) : null}

      {screen === 'onboarding' ? (
        <OnboardingScreen
          onContinue={() => {
            updateNotifications({ promptSeen: true });
            setScreen(returnTo);
          }}
        />
      ) : null}
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SettingsProvider>
        <Root />
      </SettingsProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
