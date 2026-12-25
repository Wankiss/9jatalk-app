import type { ReactNode } from 'react';
import { Text, TextInput, type TextInputProps, View } from 'react-native';

import colors from '@/theme/colors';

type AuthFieldProps = TextInputProps & {
  label: string;
  /** Optional control at the right edge, such as the show password button. */
  children?: ReactNode;
};

export function AuthField({ label, children, ...inputProps }: AuthFieldProps) {
  return (
    <View className="flex-row items-center rounded-2xl border-2 border-sand bg-white py-2 pl-4 pr-2">
      <View className="flex-1">
        <Text className="caption">{label}</Text>
        <TextInput
          className="p-0 font-body text-base text-deep"
          placeholderTextColor={colors['text-secondary']}
          cursorColor={colors.deep}
          accessibilityLabel={label}
          {...inputProps}
        />
      </View>
      {children}
    </View>
  );
}
