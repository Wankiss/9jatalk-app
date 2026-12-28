import { useAuth } from '@clerk/expo';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LanguageOption } from '@/components/language-option';
import { PEEK, StackingItem } from '@/components/stacking-item';
import { images } from '@/constants/images';
import { DEFAULT_LANGUAGE, languages } from '@/data/languages';
import { useSelectedLanguage } from '@/hooks/use-selected-language';
import { useLanguageStore } from '@/store/language-store';
import colors from '@/theme/colors';

export default function LanguageScreen() {
  const { userId } = useAuth();
  const saved = useSelectedLanguage();
  const setLanguage = useLanguageStore((state) => state.setLanguage);
  const [selected, setSelected] = useState(saved ?? DEFAULT_LANGUAGE);
  const [confirmed, setConfirmed] = useState(false);
  const [typing, setTyping] = useState(false);

  // Read by each card to work out where it sits in the list.
  const scrollY = useSharedValue(0);
  const listHeight = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  // The landscape makes way for the keyboard.
  useEffect(() => {
    const shown = Keyboard.addListener('keyboardDidShow', () => setTyping(true));
    const hidden = Keyboard.addListener('keyboardDidHide', () => setTyping(false));
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();
  const results = languages.filter((language) => language.name.toLowerCase().includes(query));

  function close() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  function confirm() {
    if (!userId) return;
    setLanguage(userId, selected);
    setConfirmed(true);
  }

  // Leave only after the saved choice has unlocked Home.
  useEffect(() => {
    if (confirmed) close();
  }, [confirmed]);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.cream }}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        {/* Stays put while the list scrolls. */}
        <View className="gap-4 px-6 pb-3 pt-2">
          <View className="h-12 justify-center">
            <Text className="text-center font-title text-2xl text-deep">Choose a language</Text>
            {/* A first-time learner has nowhere to go back to. */}
            {saved && (
              <Pressable
                className="absolute -left-3 h-12 w-12 items-center justify-center active:opacity-60"
                onPress={close}
                accessibilityRole="button"
                accessibilityLabel="Go back">
                <SymbolView
                  name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }}
                  size={32}
                  tintColor={colors.deep}
                />
              </Pressable>
            )}
          </View>

          <View className="flex-row items-center gap-3 rounded-full border-2 border-sand bg-white px-4">
            <SymbolView
              name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
              size={22}
              tintColor={colors['text-secondary']}
            />
            <TextInput
              className="flex-1 py-3 font-body text-base text-deep"
              value={search}
              onChangeText={(text) => {
                setSearch(text);
                scrollY.set(0);
              }}
              placeholder="Search languages"
              placeholderTextColor={colors['text-secondary']}
              cursorColor={colors.deep}
              autoCorrect={false}
              accessibilityLabel="Search languages"
            />
          </View>

          <Text className="font-body-bold text-lg text-deep">
            Which language do you want to learn?
          </Text>
        </View>

        {/* A new search starts again from the top. */}
        <Animated.ScrollView
          key={query}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: PEEK * 2 }}
          onLayout={(event) => {
            listHeight.value = event.nativeEvent.layout.height;
          }}
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          accessibilityRole="radiogroup">
          {results.map((language, index) => (
            <StackingItem
              key={language.code}
              index={index}
              count={results.length}
              scrollY={scrollY}
              listHeight={listHeight}>
              <LanguageOption
                language={language}
                selected={language.code === selected}
                onPress={() => setSelected(language.code)}
              />
            </StackingItem>
          ))}
          {results.length === 0 && (
            <Text className="caption py-6 text-center">No language matches your search.</Text>
          )}
        </Animated.ScrollView>

        <View className="z-10 px-6 py-3">
          <Pressable
            className="btn-primary active:opacity-80"
            onPress={confirm}
            accessibilityRole="button">
            <Text className="btn-primary-label">Continue</Text>
          </Pressable>
        </View>

        {!typing && (
          <Image
            source={images.nigeriaLandscape}
            style={{ width: '100%', height: 128, marginTop: -16 }}
            contentFit="cover"
            contentPosition="bottom"
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
