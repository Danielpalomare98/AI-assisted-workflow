// Onboarding layout (S3, S4, S5): keeps the step order inside the group.
// The owner cannot open a step after the furthest one reached; Back and swipe back just navigate.
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router, useSegments } from 'expo-router';
import { STEPS, useOnboarding } from '../../state/onboarding';
import settings from '../../mocks/settings.json';
import Button from '../../components/Button';
import { colors, spacing } from '../../theme';

export default function OnboardingLayout() {
  const { status, reachedStep } = useOnboarding();
  const segments = useSegments();
  const openStep = segments[segments.length - 1];

  // A step after the reached step is blocked: back to the reached step
  useEffect(() => {
    if (status !== 'in-progress' || !STEPS.includes(openStep)) return;
    if (STEPS.indexOf(openStep) > STEPS.indexOf(reachedStep)) router.replace(`/${reachedStep}`);
  }, [status, openStep, reachedStep]);

  return (
    <View style={styles.flex}>
      {/* The onboarding steps, with no header */}
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surfaceContainer } }}
      />

      {/* Test shortcut for criterion 19 (off by default, settings.showDevShortcut) */}
      {settings.showDevShortcut ? (
        <SafeAreaView edges={['bottom']} style={styles.devBar}>
          <Button
            label="Test: open dashboard"
            variant="text"
            onPress={() => router.push('/dashboard')}
          />
        </SafeAreaView>
      ) : null}
    </View>
  );
}

// Layout of the group and the test shortcut bar
const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.surfaceContainer,
  },
  devBar: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
    backgroundColor: colors.surfaceContainerHigh,
  },
});
