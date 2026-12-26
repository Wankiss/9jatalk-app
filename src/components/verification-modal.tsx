import { SymbolView } from 'expo-symbols';
import { type ComponentRef, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ErrorMessage } from '@/components/error-message';
import colors from '@/theme/colors';

const CODE_LENGTH = 6;

type VerificationModalProps = {
  email: string;
  busy: boolean;
  error: string | null;
  onClose: () => void;
  /** Resolves to false when the code was rejected. */
  onComplete: (code: string) => Promise<boolean>;
};

// Mount it to open it, so the code starts empty each time.
export function VerificationModal({
  email,
  busy,
  error,
  onClose,
  onComplete,
}: VerificationModalProps) {
  const [code, setCode] = useState('');
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  async function handleChange(text: string) {
    if (busy) return;
    const digits = text.replace(/\D/g, '').slice(0, CODE_LENGTH);
    setCode(digits);
    // Clear a rejected code so a new one can be typed.
    if (digits.length === CODE_LENGTH && !(await onComplete(digits))) setCode('');
  }

  function openKeyboard() {
    // Android can keep focus after the keyboard is dismissed, so focus again from scratch.
    inputRef.current?.blur();
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onShow={openKeyboard}
      onRequestClose={onClose}>
      {/* The card sits at the top of the screen, clear of the keyboard on any phone. */}
      <View className="flex-1 bg-deep/60">
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView contentContainerClassName="p-5 pt-10" keyboardShouldPersistTaps="handled">
            <View className="card items-center">
              <Pressable
                className="absolute right-2 top-2 h-12 w-12 items-center justify-center active:opacity-60"
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close">
                <SymbolView
                  name={{ ios: 'xmark', android: 'close', web: 'close' }}
                  size={24}
                  tintColor={colors['text-secondary']}
                />
              </Pressable>

              <Text className="heading mt-6 text-center">Check your email</Text>
              <Text className="mt-2 text-center font-body text-base text-text-secondary">
                We sent a 6-digit code to {email}. Enter it below.
              </Text>

              {/* Six boxes drawn over one invisible input. */}
              <View className="my-5 w-full">
                <View className="flex-row gap-2">
                  {Array.from({ length: CODE_LENGTH }, (_, index) => (
                    <View
                      key={index}
                      className={`h-14 flex-1 items-center justify-center rounded-2xl border-2 ${
                        index === code.length ? 'border-deep bg-mint' : 'border-sand bg-white'
                      }`}>
                      <Text className="font-body-bold text-2xl text-deep">{code[index]}</Text>
                    </View>
                  ))}
                </View>
                <TextInput
                  ref={inputRef}
                  className="absolute inset-0 opacity-0"
                  value={code}
                  onChangeText={handleChange}
                  onPressIn={openKeyboard}
                  keyboardType="number-pad"
                  autoComplete="one-time-code"
                  textContentType="oneTimeCode"
                  maxLength={CODE_LENGTH}
                  caretHidden
                  accessibilityLabel="6-digit verification code"
                />
              </View>

              {busy && <ActivityIndicator color={colors.deep} />}
              {error && <ErrorMessage message={error} />}
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}
