import { ClerkProvider, useAuth } from '@clerk/expo';
import { resourceCache } from '@clerk/expo/resource-cache';
import { tokenCache } from '@clerk/expo/token-cache';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { ActivityIndicator, useColorScheme, View } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import '@/global.css';
import colors from '@/theme/colors';
import { useAppFonts } from '@/theme/load-fonts';

SplashScreen.preventAutoHideAsync();

// The publishable key is safe to ship in the app. The secret key must never be here.
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded, fontError] = useAppFonts();

  if (!publishableKey) {
    throw new Error('Add EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY to .env, then restart Expo.');
  }

  // The splash screen stays up until this renders. On a font error, carry on with system fonts.
  if (!fontsLoaded && !fontError) return null;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <ClerkProvider
        publishableKey={publishableKey}
        tokenCache={tokenCache}
        // Keeps a signed-in learner signed in while offline.
        __experimental_resourceCache={resourceCache}>
        <RootNavigator />
      </ClerkProvider>
    </ThemeProvider>
  );
}

function RootNavigator() {
  const { isLoaded, isSignedIn } = useAuth();

  // Wait for Clerk before choosing between onboarding and Home.
  if (!isLoaded) {
    return (
      <View className="screen items-center justify-center">
      <ActivityIndicator size="large" color={colors.deep} />
      </View>
    );
  }

  const signedIn = Boolean(isSignedIn);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Signed out: onboarding, then sign up or sign in. Signed in: the tabs. */}
      <Stack.Protected guard={signedIn} redirectTo="onboarding">
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn} redirectTo="(tabs)">
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
