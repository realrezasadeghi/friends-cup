import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    ViewStyle
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    FadeInRight,
    FadeOutLeft,
    Layout,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { BorderRadius, Colors, Shadows, Spacing } from '../../../theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface AnimatedListItemProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  index?: number;
  style?: ViewStyle;
  swipeable?: boolean;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export const AnimatedListItem: React.FC<AnimatedListItemProps> = ({
  children,
  onPress,
  onLongPress,
  index = 0,
  style,
  swipeable = false,
  onSwipeLeft,
  onSwipeRight,
}) => {
  const translateX = useSharedValue(0);
  const scale = useSharedValue(1);
  
  const gesture = Gesture.Pan()
    .enabled(swipeable)
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd((event) => {
      if (event.translationX > 100 && onSwipeRight) {
        translateX.value = withTiming(500, { duration: 300 }, () => {
          onSwipeRight();
        });
      } else if (event.translationX < -100 && onSwipeLeft) {
        translateX.value = withTiming(-500, { duration: 300 }, () => {
          onSwipeLeft();
        });
      } else {
        translateX.value = withSpring(0);
      }
    });
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { scale: scale.value },
      ],
    };
  });
  
  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };
  
  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const content = (
    <AnimatedTouchable
      style={[styles.container, style, animatedStyle]}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      entering={FadeInRight.delay(index * 50).springify()}
      exiting={FadeOutLeft.springify()}
      layout={Layout.springify()}
    >
      {children}
    </AnimatedTouchable>
  );

  if (swipeable) {
    return <GestureDetector gesture={gesture}>{content}</GestureDetector>;
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.neutral[0],
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    ...Shadows.sm,
  },
});
