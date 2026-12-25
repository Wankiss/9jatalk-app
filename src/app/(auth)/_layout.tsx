import { Redirect, Stack } from 'expo-router';

import { hasStartedAuth } from '@/lib/auth-entry';

export default function AuthLayout() {
  if (!hasStartedAuth()) return <Redirect href="/onboarding" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
