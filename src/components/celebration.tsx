import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import colors from '@/theme/colors';

// Kept small so it stays smooth on low-cost phones.
const PIECES = 36;
const PALETTE = [colors.brand, colors.amber, colors.coral, colors['accent-text']];

/** A steady scatter from 0 to 1, so each piece keeps its place between renders. */
function scatter(index: number, salt: number) {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

/** Flowers and confetti that fall once over the whole screen. Touches pass through. */
export function Celebration() {
  return (
    <View
      style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden>
      {Array.from({ length: PIECES }, (_, index) => (
        <Piece key={index} index={index} />
      ))}
    </View>
  );
}

function Piece({ index }: { index: number }) {
  const { width, height } = useWindowDimensions();
  const progress = useSharedValue(0);

  const left = scatter(index, 1) * (width - 24);
  const delay = scatter(index, 2) * 1400;
  const duration = 2400 + scatter(index, 3) * 1600;
  const sway = 16 + scatter(index, 4) * 40;
  const turns = scatter(index, 5) * 6 - 3;
  const color = PALETTE[index % PALETTE.length];

  useEffect(() => {
    progress.set(withDelay(delay, withTiming(1, { duration, easing: Easing.linear })));
  }, [progress, delay, duration]);

  // Starts above the screen and ends below it.
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: -40 + progress.get() * (height + 80) },
      { translateX: Math.sin(progress.get() * Math.PI * 3) * sway },
      { rotate: `${progress.get() * turns * 360}deg` },
    ],
  }));

  return (
    <Animated.View style={[{ position: 'absolute', top: 0, left }, style]}>
      {index % 3 === 0 ? (
        <Flower color={color} />
      ) : (
        <View style={{ width: 8, height: 18, borderRadius: 2, backgroundColor: color }} />
      )}
    </Animated.View>
  );
}

/** Five round petals around a centre. */
function Flower({ color }: { color: string }) {
  return (
    <View style={{ width: 24, height: 24 }}>
      {[0, 1, 2, 3, 4].map((petal) => {
        const angle = (petal / 5) * Math.PI * 2;
        return (
          <View
            key={petal}
            style={{
              position: 'absolute',
              left: 7 + Math.sin(angle) * 7,
              top: 7 - Math.cos(angle) * 7,
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: color,
            }}
          />
        );
      })}
      <View
        style={{
          position: 'absolute',
          left: 8,
          top: 8,
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: colors.white,
        }}
      />
    </View>
  );
}
