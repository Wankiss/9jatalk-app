import type { ReactNode } from 'react';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';

export const ITEM_HEIGHT = 72;
export const ITEM_GAP = 8;
/** How much of each stacked card shows below the one in front. */
export const PEEK = 12;

type StackingItemProps = {
  index: number;
  count: number;
  scrollY: SharedValue<number>;
  listHeight: SharedValue<number>;
  children: ReactNode;
};

// Like iPhone notifications: cards gather in a stack at the bottom of the list and fan
// out as they are scrolled up. Cards leaving at the top shrink and fade.
export function StackingItem({ index, count, scrollY, listHeight, children }: StackingItemProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const step = ITEM_HEIGHT + ITEM_GAP;
    const top = index * step - scrollY.value;
    // The lowest place a card can rest, leaving room for two cards behind it.
    const limit = listHeight.value - ITEM_HEIGHT - PEEK * 2;

    let translateY = 0;
    let scale = 1;
    let opacity = 1;

    if (listHeight.value > 0 && top > limit) {
      const depth = (top - limit) / step;
      const stacked = Math.min(depth, 2);
      translateY = limit + stacked * PEEK - top;
      scale = 1 - stacked * 0.05;
      // Faded as it goes back, and gone beyond the second card.
      opacity = depth <= 2 ? 1 - depth * 0.25 : Math.max(0, 0.5 * (3 - depth));
    } else if (top < 0) {
      const leaving = Math.min(-top / step, 1);
      scale = 1 - leaving * 0.08;
      opacity = 1 - leaving;
    }

    return { opacity, transform: [{ translateY }, { scale }] };
  });

  return (
    <Animated.View
      style={[{ height: ITEM_HEIGHT, marginBottom: ITEM_GAP, zIndex: count - index }, animatedStyle]}>
      {children}
    </Animated.View>
  );
}
