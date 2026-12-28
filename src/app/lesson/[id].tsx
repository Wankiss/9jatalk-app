import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { lessons } from '@/data/lessons';
import colors from '@/theme/colors';

// Placeholder until the vocabulary lesson screen is built.
export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = lessons.find((item) => item.id === id);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: 24,
        backgroundColor: colors.cream,
      }}>
      <Text className="heading text-center">{lesson?.title ?? 'Lesson not found'}</Text>
      {lesson && <Text className="body-text text-center">{lesson.goal}</Text>}
      <Text className="caption">Lesson screen coming soon.</Text>
      <Pressable
        className="btn-primary active:opacity-80"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/learn'))}
        accessibilityRole="button">
        <Text className="btn-primary-label">Back</Text>
      </Pressable>
    </SafeAreaView>
  );
}
