// TEMPORARY design system test. Replace when the real Home screen is built.
import { useClerk } from '@clerk/expo';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import colors from '@/theme/colors';

// Single characters only, as listed in the task. Not words in any language.
const CHARACTERS = 'ɓ ɗ ƙ ẹ ọ ṣ ị ụ ẹ̀ ọ́';

const FONT_SAMPLES = [
  { label: 'Noto Sans Regular (Nigerian-language text)', className: 'font-lang' },
  { label: 'Noto Sans Bold (Nigerian-language text)', className: 'font-lang-bold' },
  { label: 'Baloo 2 Bold', className: 'font-title' },
  { label: 'Baloo 2 SemiBold', className: 'font-title-semibold' },
  { label: 'Nunito Regular', className: 'font-body' },
  { label: 'Nunito SemiBold', className: 'font-body-semibold' },
  { label: 'Nunito Bold', className: 'font-body-bold' },
];

export default function HomeScreen() {
  const { signOut } = useClerk();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView contentContainerClassName="gap-4 p-5 pb-28">
        <Text className="heading">Design system test</Text>

        <Pressable className="btn-cta" onPress={() => signOut()}>
          <Text className="btn-cta-label">Sign out (test)</Text>
        </Pressable>

        {FONT_SAMPLES.map((font) => (
          <View key={font.label} className="card">
            <Text className="caption">{font.label}</Text>
            <Text className={`${font.className} text-3xl text-deep`}>{CHARACTERS}</Text>
          </View>
        ))}

        <View className="chip">
          <Text className="body-text">Chip</Text>
        </View>
        <View className="btn-primary">
          <Text className="btn-primary-label">Primary button</Text>
        </View>
        <View className="btn-cta">
          <Text className="btn-cta-label">Call to action</Text>
        </View>

        <View className="flex-row flex-wrap gap-2">
          {Object.entries(colors).map(([name, value]) => (
            <View key={name} className="items-center gap-1">
              <View
                className="h-12 w-20 rounded-xl border border-sand"
                style={{ backgroundColor: value }}
              />
              <Text className="caption">{name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
