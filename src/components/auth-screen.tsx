import { Image } from 'expo-image';
import { type Href, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthField } from '@/components/auth-field';
import { VerificationModal } from '@/components/verification-modal';
import { images } from '@/constants/images';
import { setSignedIn } from '@/lib/mock-auth';
import colors from '@/theme/colors';

// Size of mascot-peek.webp, and how much of it is paws hanging over the email field.
const MASCOT_WIDTH = 520;
const MASCOT_HEIGHT = 361;
const PAW_HEIGHT = 25;

type AuthScreenProps = {
  title: string;
  subtitle: string;
  buttonLabel: string;
  showPassword?: boolean;
  switchPrompt: string;
  switchLabel: string;
  switchHref: Href;
};

// Shared layout for Sign Up and Sign In. UI only: nothing is sent anywhere yet.
export function AuthScreen({
  title,
  subtitle,
  buttonLabel,
  showPassword = false,
  switchPrompt,
  switchLabel,
  switchHref,
}: AuthScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [verifying, setVerifying] = useState(false);

  // Smaller mascot on short screens, so the buttons stay in view.
  const { height } = useWindowDimensions();
  const mascotWidth = Math.min(260, height * 0.28);
  const scale = mascotWidth / MASCOT_WIDTH;

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/onboarding');
  }

  function finishVerification() {
    setVerifying(false);
    // The root layout then shows Home and removes the signed-out screens.
    setSignedIn(true);
  }

  return (
    <View className="screen">
      <StatusBar style="dark" />

      <View className="absolute -right-20 -top-16 h-52 w-52 rounded-full bg-mint" />

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
          {/* The form is centred, with equal padding above and below. */}
          <ScrollView
            contentContainerClassName="grow justify-center px-6 py-14"
            keyboardShouldPersistTaps="handled">
            <Pressable
              className="absolute left-3 top-2 h-12 w-12 items-center justify-center active:opacity-60"
              onPress={goBack}
              accessibilityRole="button"
              accessibilityLabel="Go back">
              <SymbolView
                name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }}
                size={32}
                tintColor={colors.deep}
              />
            </Pressable>

            <Text
              className="font-title text-[32px] leading-[42px] text-deep"
              numberOfLines={1}
              adjustsFontSizeToFit>
              {title}
            </Text>
            <Text className="mt-1 font-body text-base text-text-secondary">{subtitle}</Text>

            {/* Drawn above the email field so the paws rest on its top edge. */}
            <View
              className="z-10 mt-4 items-center"
              style={{ marginBottom: -PAW_HEIGHT * scale, pointerEvents: 'none' }}>
              <Image
                source={images.mascotPeek}
                style={{ width: mascotWidth, height: MASCOT_HEIGHT * scale }}
                contentFit="contain"
                accessibilityLabel="The 9jaTalk mascot peeking over the form"
              />
            </View>

            <View className="gap-3">
              <AuthField
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
              />

              {showPassword && (
                <AuthField
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Choose a password"
                  secureTextEntry={!passwordVisible}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="new-password">
                  <Pressable
                    className="h-12 w-12 items-center justify-center active:opacity-60"
                    onPress={() => setPasswordVisible(!passwordVisible)}
                    accessibilityRole="button"
                    accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}>
                    <SymbolView
                      name={
                        passwordVisible
                          ? { ios: 'eye.slash', android: 'visibility_off', web: 'visibility_off' }
                          : { ios: 'eye', android: 'visibility', web: 'visibility' }
                      }
                      size={24}
                      tintColor={colors['text-secondary']}
                    />
                  </Pressable>
                </AuthField>
              )}

              <Pressable
                className="btn-primary active:opacity-80"
                onPress={() => setVerifying(true)}
                accessibilityRole="button">
                <Text className="btn-primary-label">{buttonLabel}</Text>
              </Pressable>
            </View>

            <View className="my-4 flex-row items-center gap-3">
              <View className="h-px flex-1 bg-sand" />
              <Text className="caption">or continue with</Text>
              <View className="h-px flex-1 bg-sand" />
            </View>

            {/* TODO: connect Google sign-in with Clerk. */}
            <Pressable
              className="flex-row items-center justify-center gap-3 rounded-full border-2 border-sand bg-white px-6 py-3.5 active:opacity-80"
              accessibilityRole="button">
              <Image source={images.googleG} style={{ width: 24, height: 24 }} />
              <Text className="font-body-bold text-lg text-deep">Continue with Google</Text>
            </Pressable>

            {/* TODO: connect Apple sign-in with Clerk. */}
            <Pressable
              className="mt-3 flex-row items-center justify-center gap-3 rounded-full border-2 border-sand bg-white px-6 py-3.5 active:opacity-80"
              accessibilityRole="button">
              <Image
                source={images.appleLogo}
                style={{ width: 24, height: 24 }}
                contentFit="contain"
              />
              <Text className="font-body-bold text-lg text-deep">Continue with Apple</Text>
            </Pressable>

            <View className="mt-4 flex-row flex-wrap items-center justify-center gap-1">
              <Text className="font-body text-base text-text-secondary">{switchPrompt}</Text>
              <Pressable
                onPress={() => router.replace(switchHref)}
                hitSlop={12}
                accessibilityRole="link">
                <Text className="font-body-bold text-base text-accent-text">{switchLabel}</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {verifying && (
        <VerificationModal
          email={email.trim()}
          onClose={() => setVerifying(false)}
          onComplete={finishVerification}
        />
      )}
    </View>
  );
}
