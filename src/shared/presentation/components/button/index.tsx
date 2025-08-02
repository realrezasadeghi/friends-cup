import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import {
    BorderRadius,
    Colors,
    Shadows,
    Spacing,
    Typography,
} from '../../theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface AnimatedButtonProps {
  title: string;
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  iconPosition?: 'left' | 'right';
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
  textStyle,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, {
      damping: 15,
      stiffness: 150,
    });
    opacity.value = withTiming(0.8, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 150,
    });
    opacity.value = withTiming(1, { duration: 100 });
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const isDisabled = disabled || loading;

  const getIconColor = () => {
    switch (variant) {
      case 'primary':
      case 'danger':
        return Colors.neutral[0];
      default:
        return Colors.primary[500];
    }
  };

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator size="small" color={getIconColor()} />;
    }

    return (
      <>
        {icon && iconPosition === 'left' && (
          <MaterialCommunityIcons
            name={icon as any}
            size={sizeConfig[size].iconSize}
            color={getIconColor()}
            style={{ marginRight: Spacing.sm }}
          />
        )}
        <Text
          style={[
            styles.text,
            styles[`${variant}Text`],
            sizeConfig[size].text,
            isDisabled && styles.disabledText,
            textStyle,
          ]}
        >
          {title}
        </Text>
        {icon && iconPosition === 'right' && (
          <MaterialCommunityIcons
            name={icon as any}
            size={sizeConfig[size].iconSize}
            color={getIconColor()}
            style={{ marginLeft: Spacing.sm }}
          />
        )}
      </>
    );
  };

  return (
    <AnimatedTouchable
      style={[
        styles.base,
        styles[variant],
        sizeConfig[size].container,
        isDisabled && styles.disabled,
        fullWidth && { width: '100%' },
        style,
        animatedStyle,
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      activeOpacity={1}
    >
      {renderContent()}
    </AnimatedTouchable>
  );
};

const sizeConfig = {
  small: {
    container: {
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      minHeight: 32,
    },
    text: {
      fontSize: Typography.fontSize.sm,
    },
    iconSize: 16,
  },
  medium: {
    container: {
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      minHeight: 44,
    },
    text: {
      fontSize: Typography.fontSize.base,
    },
    iconSize: 20,
  },
  large: {
    container: {
      paddingHorizontal: Spacing.xl,
      paddingVertical: Spacing.base,
      minHeight: 56,
    },
    text: {
      fontSize: Typography.fontSize.lg,
    },
    iconSize: 24,
  },
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.base,
    ...Shadows.sm,
  },
  primary: {
    backgroundColor: Colors.primary[500],
  },
  secondary: {
    backgroundColor: Colors.primary[100],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.primary[500],
    shadowOpacity: 0,
    elevation: 0,
  },
  ghost: {
    backgroundColor: 'transparent',
    shadowOpacity: 0,
    elevation: 0,
  },
  danger: {
    backgroundColor: Colors.error.main,
  },
  text: {
    fontFamily: Typography.fontFamily.medium,
    textAlign: 'center',
  },
  primaryText: {
    color: Colors.neutral[0],
  },
  secondaryText: {
    color: Colors.primary[700],
  },
  outlineText: {
    color: Colors.primary[500],
  },
  ghostText: {
    color: Colors.primary[500],
  },
  dangerText: {
    color: Colors.neutral[0],
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.7,
  },
});
