/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import notifee, { TimestampTrigger, TriggerType } from '@notifee/react-native';
import { useCallback, useEffect, useState } from 'react';
import {
  Button,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import BootSplash from 'react-native-bootsplash';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    BootSplash.hide({ fade: true });
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [message, setMessage] = useState('');

  const scheduleNotification = useCallback(async () => {
    try {
      await notifee.requestPermission();

      const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
      });

      const trigger: TimestampTrigger = {
        type: TriggerType.TIMESTAMP,
        timestamp: Date.now() + 15 * 1000,
      };

      await notifee.createTriggerNotification(
        {
          title: 'Scheduled notification',
          body: 'This fired 15 seconds after tapping the button.',
          android: {
            channelId,
            pressAction: {
              id: 'default',
            },
          },
        },
        trigger,
      );

      setMessage('Notification scheduled for 15 seconds from now.');
    } catch {
      setMessage('Failed to schedule notification.');
    }
  }, []);

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top + 24,
          paddingBottom: safeAreaInsets.bottom + 24,
        },
      ]}
    >
      <Text style={styles.title}>Bootsplash bug demo</Text>
      <Button
        title="Schedule notification in 15 seconds"
        onPress={scheduleNotification}
      />
      <Text style={styles.message}>{message}</Text>

      <View style={styles.stepsCard}>
        <Text style={styles.stepsTitle}>Repro steps</Text>
        <Text style={styles.stepText}>1. Press ☝️ button</Text>
        <Text style={styles.stepText}>2. Close app</Text>
        <Text style={styles.stepText}>
          3. Open app, but put it to background before splash screen is hidden
        </Text>
        <Text style={styles.stepText}>4. Press on notification</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
  },
  message: {
    textAlign: 'center',
  },
  stepsCard: {
    marginTop: 6,
    width: '100%',
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
  },
  stepsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  stepText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1e293b',
  },
});

export default App;
