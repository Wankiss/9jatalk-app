import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';

import colors from '@/theme/colors';

type ChoiceCardProps = {
  title: string;
  description?: string;
  icon?: SymbolViewProps['name'];
  selected: boolean;
  /** "radio" when only one can be chosen, "checkbox" when several can. */
  role: 'radio' | 'checkbox';
  onPress: () => void;
};

export function ChoiceCard({ title, description, icon, selected, role, onPress }: ChoiceCardProps) {
  return (
    <Pressable
      className={`flex-row items-center gap-3 rounded-2xl border-2 px-4 py-4 active:opacity-80 ${
        selected ? 'border-brand bg-mint' : 'border-sand bg-white'
      }`}
      onPress={onPress}
      accessibilityRole={role}
      accessibilityState={{ checked: selected }}>
      {icon && <SymbolView name={icon} size={24} tintColor={colors.deep} />}
      <View className="flex-1">
        <Text className="font-body-bold text-base text-deep">{title}</Text>
        {description && <Text className="caption mt-1">{description}</Text>}
      </View>
      {selected && (
        <SymbolView
          name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
          size={24}
          tintColor={colors.deep}
        />
      )}
    </Pressable>
  );
}
