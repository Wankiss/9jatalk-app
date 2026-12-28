import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import type { Language } from '@/types/learning';

/** The language's artwork, or its first letter in a ring until it has some. */
export function LanguageEmblem({ language, size }: { language: Language; size: number }) {
  if (language.emblem) {
    return <Image source={language.emblem} style={{ width: size, height: size }} />;
  }

  return (
    <View
      className="items-center justify-center rounded-full border-[3px] border-brand bg-cream"
      style={{ width: size, height: size }}>
      <Text className="font-title text-deep" style={{ fontSize: size * 0.45 }}>
        {language.name[0]}
      </Text>
    </View>
  );
}
