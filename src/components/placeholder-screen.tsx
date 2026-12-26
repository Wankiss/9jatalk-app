import type { ReactNode } from 'react';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import colors from '@/theme/colors';

export function PlaceholderScreen({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, backgroundColor: colors.cream }}>
      <Text className="heading">{title}</Text>
      <Text className="caption text-center">Coming soon.</Text>
      {children}
    </SafeAreaView>
  );
}
