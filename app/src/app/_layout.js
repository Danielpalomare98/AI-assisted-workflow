// Root layout (guard for every route): loads fonts, mounts the onboarding state and runs the onboarding guard.
import { useEffect } from 'react';
import { Stack, router, usePathname, useRootNavigationState } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Roboto_400Regular, Roboto_500Medium } from '@expo-google-fonts/roboto';
import { OnboardingProvider, STEPS, useOnboarding } from '../state/onboarding';
import settings from '../mocks/settings.json';
import { colors } from '../theme';

// Root: fonts first, then the provider around the app
export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Roboto_400Regular, Roboto_500Medium });
  if (!fontsLoaded) return null;

  return (
    <OnboardingProvider>
      <StatusBar style="dark" />
      <GuardedStack />
    </OnboardingProvider>
  );
}

// The app stack, with the guard running on every route change
function GuardedStack() {
  useOnboardingGuard();
  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surfaceContainer } }}
    />
  );
}

// Onboarding cannot be skipped.
// - In progress: any route outside the onboarding steps (except legal/*) goes to the reached step.
//   The step order inside the group is kept by (onboarding)/_layout.js.
// - Before a link is checked: the dashboard, the users pages (Story 02) and the onboarding steps go to S1.
// - Done with settings.onboardingDone on (Story 02 test switch): S1 (/) goes to the dashboard.
function useOnboardingGuard() {
  const { status, reachedStep } = useOnboarding();
  const pathname = usePathname();
  const navigationState = useRootNavigationState();
  const ready = Boolean(navigationState?.key);

  useEffect(() => {
    if (!ready) return;
    const isStep = STEPS.some((step) => pathname === `/${step}`);
    const isLegal = pathname.startsWith('/legal/');
    const isUsers = pathname === '/users' || pathname.startsWith('/users/');

    let target = null;
    if (status === 'in-progress' && !isStep && !isLegal) target = `/${reachedStep}`;
    if (status === 'none' && (isStep || isUsers || pathname === '/dashboard')) target = '/';
    if (status === 'done' && settings.onboardingDone && pathname === '/') target = '/dashboard';

    if (target && target !== pathname) router.replace(target);
  }, [ready, status, reachedStep, pathname]);
}
