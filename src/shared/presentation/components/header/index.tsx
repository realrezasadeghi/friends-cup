import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    Extrapolate,
    interpolate,
    SharedValue,
    useAnimatedStyle,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Shadows, Spacing, Typography } from '../../theme';

interface AnimatedHeaderProps {
  title: string;
  subtitle?: string;
  scrollY?: SharedValue<number>;
  onBackPress?: () => void;
  rightIcon?: string;
  onRightPress?: () => void;
  transparent?: boolean;
}

export const AnimatedHeader: React.FC<AnimatedHeaderProps> = ({
  title,
  subtitle,
  scrollY,
  onBackPress,
  rightIcon,
  onRightPress,
  transparent = false,
}) => {
  const insets = useSafeAreaInsets();

  const headerAnimatedStyle = useAnimatedStyle(() => {
    if (!scrollY) return {};

    const opacity = interpolate(
      scrollY.value,
      [0, 100],
      [transparent ? 0 : 1, 1],
      Extrapolate.CLAMP,
    );

    const elevation = interpolate(
      scrollY.value,
      [0, 50],
      [0, 8],
      Extrapolate.CLAMP,
    );

    return {
      opacity,
      elevation,
      shadowOpacity: elevation / 40,
    };
  });

  const titleAnimatedStyle = useAnimatedStyle(() => {
    if (!scrollY) return {};

    const scale = interpolate(
      scrollY.value,
      [0, 100],
      [1.2, 1],
      Extrapolate.CLAMP,
    );

    const translateY = interpolate(
      scrollY.value,
      [0, 100],
      [20, 0],
      Extrapolate.CLAMP,
    );

    return {
      transform: [{ scale }, { translateY }],
    };
  });

  return (
    <>
      <StatusBar
        barStyle={transparent ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      <Animated.View
        style={[
          styles.container,
          { paddingTop: insets.top + Spacing.sm },
          headerAnimatedStyle,
        ]}
      >
        <View style={styles.content}>
          {onBackPress && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBackPress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={24}
                color={Colors.neutral[700]}
              />
            </TouchableOpacity>
          )}

          <View style={styles.titleContainer}>
            <Animated.Text
              style={[styles.title, titleAnimatedStyle]}
              numberOfLines={1}
            >
              {title}
            </Animated.Text>
            {subtitle && (
              <Text style={styles.subtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            )}
          </View>

          {rightIcon && (
            <TouchableOpacity
              style={styles.rightButton}
              onPress={onRightPress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <MaterialCommunityIcons
                name={rightIcon as any}
                size={24}
                color={Colors.neutral[700]}
              />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    backgroundColor: Colors.neutral[0],
    ...Shadows.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.sm,
  },
  backButton: {
    padding: Spacing.xs,
    marginRight: Spacing.sm,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: Typography.fontSize.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
  },
  subtitle: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
    marginTop: 2,
  },
  rightButton: {
    padding: Spacing.xs,
    marginLeft: Spacing.sm,
  },
});
