import { useAuth, useUser } from '@clerk/expo';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import {
  BackHandler,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChoiceCard } from '@/components/choice-card';
import { DEFAULT_LANGUAGE, getLanguage } from '@/data/languages';
import { interests, levels, reasons } from '@/data/profile-options';
import { useSelectedLanguage } from '@/hooks/use-selected-language';
import { useProfileStore } from '@/store/profile-store';
import colors from '@/theme/colors';
import type { Level } from '@/types/learning';

const STEP_COUNT = 4;

// Adds the item, or removes it if it is already chosen.
function toggle(list: string[], item: string) {
  return list.includes(item) ? list.filter((other) => other !== item) : [...list, item];
}

// Four short questions, asked once after choosing a language.
export default function AboutYouScreen() {
  const { userId } = useAuth();
  const { user } = useUser();
  const language = getLanguage(useSelectedLanguage() ?? DEFAULT_LANGUAGE);
  const saveProfile = useProfileStore((state) => state.saveProfile);

  const [step, setStep] = useState(0);
  const [name, setName] = useState(user?.firstName ?? '');
  const [level, setLevel] = useState<Level | null>(null);
  const [chosenReasons, setChosenReasons] = useState<string[]>([]);
  const [chosenInterests, setChosenInterests] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const answered = [
    name.trim().length > 0,
    level !== null,
    chosenReasons.length > 0,
    chosenInterests.length > 0,
  ][step];
  const isLastStep = step === STEP_COUNT - 1;

  function next() {
    if (!isLastStep) {
      setStep(step + 1);
      return;
    }
    if (!userId || !level) return;
    saveProfile(userId, {
      name: name.trim(),
      level,
      reasons: chosenReasons,
      interests: chosenInterests,
    });
    setFinished(true);
  }

  // Leave only after the saved answers have unlocked Home.
  useEffect(() => {
    if (finished) router.replace('/');
  }, [finished]);

  // The phone's Back button goes to the previous question.
  useEffect(() => {
    if (step === 0) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setStep(step - 1);
      return true;
    });
    return () => subscription.remove();
  }, [step]);

  const title = [
    'What should we call you?',
    `How much ${language.name} do you know?`,
    `Why are you learning ${language.name}?`,
    'What are you interested in?',
  ][step];
  const subtitle = [
    'Your name will be used to personalise your lessons.',
    null,
    'Select all that apply.',
    'Select all that apply.',
  ][step];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View className="h-16 flex-row items-center gap-3 px-6">
          {step > 0 && (
            <Pressable
              className="-ml-3 h-12 w-12 items-center justify-center active:opacity-60"
              onPress={() => setStep(step - 1)}
              accessibilityRole="button"
              accessibilityLabel="Previous question">
              <SymbolView
                name={{ ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' }}
                size={28}
                tintColor={colors.deep}
              />
            </Pressable>
          )}
          <View
            className="h-2 flex-1 overflow-hidden rounded-full bg-sand"
            accessible
            accessibilityLabel={`Question ${step + 1} of ${STEP_COUNT}`}>
            <View
              className={`h-2 rounded-full ${isLastStep && answered ? 'bg-brand' : 'bg-amber'}`}
              style={{ width: `${((step + 1) / STEP_COUNT) * 100}%` }}
            />
          </View>
        </View>

        {/* The question and answers sit in the middle, with equal space above and below. */}
        <ScrollView
          key={step}
          contentContainerClassName="grow justify-center px-6 py-4"
          keyboardShouldPersistTaps="handled">
          <Text className="font-title text-[32px] leading-[42px] text-deep">{title}</Text>
          {subtitle && (
            <Text className="mt-2 font-body text-base text-text-secondary">{subtitle}</Text>
          )}

          <View className="mt-8">
            {step === 0 && (
              <TextInput
                className="border-b-2 border-deep py-3 font-body text-xl text-deep"
                value={name}
                onChangeText={setName}
                onSubmitEditing={() => answered && next()}
                placeholder="Your name"
                placeholderTextColor={colors['text-secondary']}
                cursorColor={colors.deep}
                autoCapitalize="words"
                autoComplete="given-name"
                maxLength={30}
                returnKeyType="next"
                accessibilityLabel="Your name"
              />
            )}

            {step === 1 && (
              <View className="gap-3" accessibilityRole="radiogroup">
                {levels.map((option) => (
                  <ChoiceCard
                    key={option.id}
                    title={option.title}
                    description={option.description}
                    role="radio"
                    selected={level === option.id}
                    onPress={() => setLevel(option.id)}
                  />
                ))}
              </View>
            )}

            {step === 2 && (
              <View className="gap-3">
                {reasons.map((option) => (
                  <ChoiceCard
                    key={option.title}
                    title={option.title}
                    icon={option.icon}
                    role="checkbox"
                    selected={chosenReasons.includes(option.title)}
                    onPress={() => setChosenReasons(toggle(chosenReasons, option.title))}
                  />
                ))}
              </View>
            )}

            {step === 3 && (
              <View className="flex-row flex-wrap gap-3">
                {interests.map((interest) => {
                  const selected = chosenInterests.includes(interest);
                  return (
                    <Pressable
                      key={interest}
                      className={`rounded-full border-2 px-5 py-3 active:opacity-80 ${
                        selected ? 'border-deep bg-deep' : 'border-sand bg-white'
                      }`}
                      onPress={() => setChosenInterests(toggle(chosenInterests, interest))}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selected }}>
                      <Text
                        className={`font-body-semibold text-base ${selected ? 'text-white' : 'text-deep'}`}>
                        {interest}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>
        </ScrollView>

        <View className="border-t border-sand px-6 py-4">
          <Pressable
            className={`items-center rounded-full px-6 py-4 active:opacity-80 ${answered ? 'bg-deep' : 'bg-sand'}`}
            onPress={next}
            disabled={!answered}
            accessibilityRole="button"
            accessibilityState={{ disabled: !answered }}>
            <Text
              className={`font-body-bold text-lg ${answered ? 'text-white' : 'text-text-secondary'}`}>
              {isLastStep ? 'Get Started' : 'Continue'}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
