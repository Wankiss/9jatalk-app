import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';

import { audioClips } from '@/constants/audio';
import { vocabImages } from '@/constants/images';
import { swatches } from '@/constants/swatches';
import colors from '@/theme/colors';
import type { LanguageItem } from '@/types/learning';

type LessonItemCardProps = {
  item: LanguageItem;
  languageName: string;
};

export function LessonItemCard({ item, languageName }: LessonItemCardProps) {
  const hasClip = Boolean(audioClips[item.audioKey]);
  // The item id is the language code, a dash, then the key shared by every language.
  const key = item.id.slice(item.id.indexOf('-') + 1);
  const picture = vocabImages[key];
  const swatch = swatches[key];
  // Long phrases need a smaller size to stay on a few lines.
  const textSize = item.text.length > 16 ? 'text-3xl' : 'text-5xl';

  return (
    <View className="grow gap-4">
      <View className="items-center rounded-3xl bg-mint px-6 py-7">
        <Text className={`text-center font-lang-bold text-deep ${textSize}`}>{item.text}</Text>
        <Text className="caption mt-1">In {languageName}</Text>
        <View className="my-4 h-px self-stretch bg-brand opacity-30" />
        <Text className="text-center font-title-semibold text-3xl text-deep">{item.meaning}</Text>
        <Text className="caption mt-1">In English</Text>

        {item.text !== 'TODO' && !item.reviewedBy && (
          <View className="mt-4 rounded-full bg-coral-soft px-3 py-1">
            <Text className="font-body text-xs text-on-fill">Draft: not yet checked by a native speaker</Text>
          </View>
        )}
      </View>

      {/* Playback comes with the recordings, so the row is off for now. */}
      <Pressable
        className="flex-row items-center gap-3 rounded-2xl bg-white px-5 py-4"
        disabled
        accessibilityRole="button"
        accessibilityLabel="Play recording"
        accessibilityState={{ disabled: true }}>
        <View className="flex-1">
          <Text className="font-body-bold text-lg text-deep">Pronunciation</Text>
          {item.pronunciation !== 'TODO' && (
            <Text className="font-lang text-base text-accent-text">{item.pronunciation}</Text>
          )}
          <Text className="caption">{hasClip ? 'Playback coming soon' : 'Recording coming soon'}</Text>
        </View>
        <SymbolView
          name={{ ios: 'speaker.wave.2.fill', android: 'volume_up', web: 'volume_up' }}
          size={28}
          tintColor={colors['text-secondary']}
        />
      </Pressable>

      {/* Takes the space down to the button, with the picture in the middle of it. */}
      {(picture || swatch) && (
        <View
          className="grow items-center justify-center"
          accessible
          accessibilityRole="image"
          accessibilityLabel={item.meaning}>
          {picture ? (
            <Image source={picture} style={{ width: '100%', height: 200 }} contentFit="contain" />
          ) : (
            // A border keeps the white swatch visible on the cream screen.
            <View className="h-36 w-36 rounded-full border-4 border-sand" style={{ backgroundColor: swatch }} />
          )}
        </View>
      )}
    </View>
  );
}
