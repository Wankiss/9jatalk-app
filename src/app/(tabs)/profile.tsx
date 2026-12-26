import { useClerk } from '@clerk/expo';
import { Pressable, Text } from 'react-native';

import { PlaceholderScreen } from '@/components/placeholder-screen';

export default function ProfileScreen() {
  const { signOut } = useClerk();

  return (
    <PlaceholderScreen title="Profile">
      <Pressable
        className="btn-primary active:opacity-80"
        onPress={() => signOut()}
        accessibilityRole="button">
        <Text className="btn-primary-label">Sign out</Text>
      </Pressable>
    </PlaceholderScreen>
  );
}
