import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { Colors, Shadows } from '../../theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface AnimatedFABProps {
  icon: string;
  onPress: () => void;
  style?: ViewStyle;
  color?: string;
  backgroundColor?: string;
  visible?: boolean;
}

export const AnimatedFAB: React.FC<AnimatedFABProps> = ({
  icon,
  onPress,
  style,
  color = Colors.neutral[0],
  backgroundColor = Colors.primary[500],
  visible = true,
}) => {
  const scale = useSharedValue(0);
  const rotation = useSharedValue(0);
  const translateY = useSharedValue(100);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, {
        damping: 15,
        stiffness: 150,
      });
      scale.value = withSequence(
        withTiming(1.2, { duration: 200 }),
        withSpring(1, {
          damping: 10,
          stiffness: 150,
        }),
      );
      rotation.value = withSpring(360, {
        damping: 15,
        stiffness: 150,
      });
    } else {
      translateY.value = withSpring(100);
      scale.value = withTiming(0, { duration: 200 });
    }
  }, [visible]);

  const handlePress = () => {
    scale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withSpring(1, {
        damping: 10,
        stiffness: 150,
      }),
    );
    onPress();
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { translateY: translateY.value },
        { rotate: `${rotation.value}deg` },
      ],
      opacity: interpolate(scale.value, [0, 1], [0, 1], Extrapolate.CLAMP),
    };
  });

  return (
    <AnimatedTouchable
      style={[styles.container, { backgroundColor }, style, animatedStyle]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <MaterialCommunityIcons name={icon as any} size={24} color={color} />
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
});
