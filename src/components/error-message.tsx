import { Text, View } from 'react-native';

export function ErrorMessage({ message }: { message: string }) {
  return (
    <View className="w-full rounded-2xl bg-coral-soft px-4 py-3" accessibilityRole="alert">
      <Text className="text-center font-body-semibold text-sm text-on-fill">{message}</Text>
    </View>
  );
}
