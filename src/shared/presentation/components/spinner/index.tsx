import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import { Colors, Typography } from '../../theme';

interface AnimatedSpinnerProps {
  message?: string;
  size?: 'small' | 'large';
  color?: string;
}

export const AnimatedSpinner: React.FC<AnimatedSpinnerProps> = ({
  message,
  size = 'large',
  color = Colors.primary[500],
}) => {
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 1000,
        easing: Easing.linear,
      }),
      -1,
    );

    scale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 500 }),
        withTiming(1, { duration: 500 }),
      ),
      -1,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
    };
  });

  const iconSize = size === 'small' ? 24 : 48;

  return (
    <View style={styles.container}>
      <Animated.View style={animatedStyle}>
        <MaterialCommunityIcons name="loading" size={iconSize} color={color} />
      </Animated.View>
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    marginTop: 12,
    fontSize: Typography.fontSize.base,
    color: Colors.neutral[600],
    fontFamily: Typography.fontFamily.regular,
  },
});
