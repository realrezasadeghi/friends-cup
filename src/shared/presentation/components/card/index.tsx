import React from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolate,
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { BorderRadius, Colors, Shadows, Spacing } from '../../theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface AnimatedCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  padding?: boolean;
  elevation?: 'sm' | 'base' | 'md' | 'lg';
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  onPress,
  style,
  padding = true,
  elevation = 'base',
}) => {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const tap = Gesture.Tap()
    .onBegin(() => {
      scale.value = withSpring(0.98, {
        damping: 15,
        stiffness: 150,
      });
      translateY.value = withSpring(2, {
        damping: 15,
        stiffness: 150,
      });
    })
    .onEnd(() => {
      scale.value = withSpring(1, {
        damping: 15,
        stiffness: 150,
      });
      translateY.value = withSpring(0, {
        damping: 15,
        stiffness: 150,
      });
      if (onPress) {
        runOnJS(onPress)();
      }
    })
    .onFinalize(() => {
      scale.value = withSpring(1);
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => {
    const shadowOpacity = interpolate(
      scale.value,
      [0.98, 1],
      [
        Shadows[elevation].shadowOpacity * 0.5,
        Shadows[elevation].shadowOpacity,
      ],
      Extrapolate.CLAMP,
    );

    return {
      transform: [{ scale: scale.value }, { translateY: translateY.value }],
      shadowOpacity,
    };
  });

  const content = (
    <Animated.View
      style={[
        styles.card,
        Shadows[elevation],
        padding && styles.padding,
        style,
        animatedStyle,
      ]}
    >
      {children}
    </Animated.View>
  );

  if (onPress) {
    return <GestureDetector gesture={tap}>{content}</GestureDetector>;
  }

  return content;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.neutral[0],
    borderRadius: BorderRadius.md,
  },
  padding: {
    padding: Spacing.base,
  },
});
