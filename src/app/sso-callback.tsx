import { router } from 'expo-router';
import { useEffect } from 'react';

// Google sends the app back to this address. The screen that started the sign-in is still
// underneath and finishes it, so this one only steps out of the way.
export default function SsoCallbackScreen() {
  useEffect(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, []);

  return null;
}
