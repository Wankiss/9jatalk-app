import { Tabs } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { type ColorValue, Easing } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import colors from '@/theme/colors';
import fonts from '@/theme/fonts';

const INACTIVE = 'rgba(214, 243, 228, 0.7)'; // mint, softened

const tabs: { name: string; title: string; icon: SymbolViewProps['name'] }[] = [
  { name: 'index', title: 'Home', icon: { ios: 'house', android: 'home', web: 'home' } },
  { name: 'learn', title: 'Learn', icon: { ios: 'book', android: 'menu_book', web: 'menu_book' } },
  { name: 'practice', title: 'Practice', icon: { ios: 'mic', android: 'mic', web: 'mic' } },
  { name: 'profile', title: 'Profile', icon: { ios: 'person', android: 'person', web: 'person' } },
];

export default function TabsLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.amber,
        tabBarInactiveTintColor: INACTIVE,
        tabBarStyle: {
          backgroundColor: colors.deep,
          borderTopWidth: 0,
          height: 64 + bottom,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontFamily: fonts['body-semibold'], fontSize: 12 },
        sceneStyle: { backgroundColor: colors.cream },
        // A short linear cross-fade, with no bounce.
        animation: 'fade',
        transitionSpec: { animation: 'timing', config: { duration: 180, easing: Easing.linear } },
      }}>
      {tabs.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color }: { color: ColorValue }) => (
              <SymbolView name={icon} size={26} tintColor={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
