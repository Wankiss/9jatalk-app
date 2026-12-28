import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';

import { LanguageEmblem } from '@/components/language-emblem';
import colors from '@/theme/colors';
import type { Language } from '@/types/learning';

type LanguageOptionProps = {
  language: Language;
  selected: boolean;
  onPress: () => void;
};

export function LanguageOption({ language, selected, onPress }: LanguageOptionProps) {
  return (
    <Pressable
      className={`h-[72px] flex-row items-center gap-4 rounded-2xl border-2 px-3 active:opacity-80 ${
        selected ? 'border-brand bg-mint' : 'border-sand bg-white'
      }`}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}>
      <LanguageEmblem language={language} size={44} />
      <View className="flex-1">
        <Text className="font-body-bold text-base text-deep">{language.name}</Text>
        <Text className="font-lang text-sm text-text-secondary">{language.greeting}</Text>
      </View>
      {selected ? (
        <View className="h-6 w-6 items-center justify-center rounded-full bg-deep">
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            size={16}
            tintColor={colors.white}
          />
        </View>
      ) : (
        <SymbolView
          name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
          size={24}
          tintColor={colors['text-secondary']}
        />
      )}
    </Pressable>
  );
}
