import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { images } from '@/constants/images';
import { startAuth } from '@/lib/auth-entry';
import colors from '@/theme/colors';

export default function OnboardingScreen() {
  return (
    <View className="screen">
      <StatusBar style="dark" />

      {/* Decorative corner shapes */}
      <View className="absolute -right-24 -top-20 h-64 w-64 rounded-full bg-mint" />
      <View className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-mint" />

      <SafeAreaView style={{ flex: 1 }}>
        {/* One group, centred so the space above and below it is equal. */}
        <View className="flex-1 justify-center gap-6 px-6 py-8">
          <View className="mb-6 flex-row items-center justify-center gap-2">
            <Image source={images.logoFace} style={{ width: 48, height: 40 }} />
            <Text className="font-title text-3xl text-deep">
              9ja<Text className="text-amber">Talk</Text>
            </Text>
          </View>

          <View>
            <Text className="font-title text-[32px] leading-[40px] text-deep">
              Your Nigerian{'\n'}Language <Text className="text-accent-text">Teacher</Text>
            </Text>
            <Text className="mt-3 font-body text-base leading-6 text-text-secondary">
              Learn major and local Nigerian languages the right way. Listen, practice, speak, and converse with Yoruba, Igbo, Hausa and many more.
            </Text>
          </View>

          {/* The greeting bubbles are part of this artwork. */}
          <Image
            source={images.mascotWelcomeGreetings}
            // Square artwork. It shrinks on short screens so nothing is pushed off.
            style={{ width: '100%', aspectRatio: 1, flexShrink: 1 }}
            contentFit="contain"
            accessibilityLabel="The 9jaTalk mascot waving hello"
          />

          <Pressable
            className="btn-primary active:opacity-80"
            onPress={() => {
              startAuth();
              router.push('/sign-up');
            }}
            accessibilityRole="button">
            <Text className="btn-primary-label">Get Started</Text>
            <View className="absolute bottom-0 right-6 top-0 justify-center">
              <SymbolView
                name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                size={28}
                tintColor={colors.white}
              />
            </View>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
