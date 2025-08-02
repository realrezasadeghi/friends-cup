import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import Animated, {
    Extrapolate,
    FadeInDown,
    interpolate,
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { BorderRadius, Colors, Spacing, Typography } from '../../theme';

interface AnimatedInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  error?: string;
  required?: boolean;
  helperText?: string;
  containerStyle?: ViewStyle;
  icon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
}

export const AnimatedInput: React.FC<AnimatedInputProps> = ({
  label,
  error,
  required,
  helperText,
  containerStyle,
  icon,
  rightIcon,
  onRightIconPress,
  value,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const animationValue = useSharedValue(0);
  const errorAnimation = useSharedValue(error ? 1 : 0);

  React.useEffect(() => {
    animationValue.value = withSpring(isFocused || value ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [isFocused, value]);

  React.useEffect(() => {
    errorAnimation.value = withSpring(error ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });

    if (error) {
      // Shake animation on error
      animationValue.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(0, { duration: 50 }),
      );
    }
  }, [error]);

  const labelAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      animationValue.value,
      [0, 1],
      [0, -25],
      Extrapolate.CLAMP,
    );

    const scale = interpolate(
      animationValue.value,
      [0, 1],
      [1, 0.85],
      Extrapolate.CLAMP,
    );

    const color = interpolateColor(
      errorAnimation.value,
      [0, 1],
      [Colors.neutral[600], Colors.error.main],
    );

    return {
      transform: [
        { translateY },
        { scale },
        { translateX: interpolate(scale, [1, 0.85], [0, -10]) },
      ],
      color,
    };
  });

  const inputContainerAnimatedStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      errorAnimation.value,
      [0, 1],
      [
        isFocused ? Colors.primary[500] : Colors.neutral[300],
        Colors.error.main,
      ],
    );

    const borderWidth = interpolate(
      animationValue.value,
      [0, 1],
      [1, 2],
      Extrapolate.CLAMP,
    );

    return {
      borderColor,
      borderWidth,
      transform: [
        {
          translateX: animationValue.value,
        },
      ],
    };
  });

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => inputRef.current?.focus()}
      >
        <Animated.View
          style={[styles.inputContainer, inputContainerAnimatedStyle]}
        >
          {icon && (
            <MaterialCommunityIcons
              name={icon as any}
              size={20}
              color={isFocused ? Colors.primary[500] : Colors.neutral[500]}
              style={styles.leftIcon}
            />
          )}

          <View style={styles.inputWrapper}>
            <Animated.Text style={[styles.label, labelAnimatedStyle]}>
              {label} {required && <Text style={styles.required}>*</Text>}
            </Animated.Text>

            <TextInput
              ref={inputRef}
              style={[
                styles.input,
                icon && styles.inputWithIcon,
                props.multiline && styles.textArea,
              ]}
              value={value}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholderTextColor={Colors.neutral[400]}
              {...props}
            />
          </View>

          {rightIcon && (
            <TouchableOpacity
              onPress={onRightIconPress}
              style={styles.rightIconButton}
            >
              <MaterialCommunityIcons
                name={rightIcon as any}
                size={20}
                color={Colors.neutral[500]}
              />
            </TouchableOpacity>
          )}
        </Animated.View>
      </TouchableOpacity>

      {helperText && !error && (
        <Animated.Text style={styles.helperText}>{helperText}</Animated.Text>
      )}

      {error && (
        <Animated.Text
          style={[styles.errorText]}
          entering={FadeInDown.springify()}
        >
          {error}
        </Animated.Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.base,
    backgroundColor: Colors.neutral[50],
    paddingHorizontal: Spacing.base,
    minHeight: 56,
  },
  leftIcon: {
    marginRight: Spacing.sm,
  },
  inputWrapper: {
    flex: 1,
    paddingTop: Spacing.sm,
  },
  label: {
    position: 'absolute',
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    top: 18,
    left: 0,
  },
  required: {
    color: Colors.error.main,
  },
  input: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[900],
    paddingVertical: Spacing.sm,
    paddingTop: Spacing.base,
  },
  inputWithIcon: {
    paddingLeft: 0,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  rightIconButton: {
    padding: Spacing.xs,
  },
  helperText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
    marginTop: Spacing.xs,
  },
  errorText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.error.main,
    marginTop: Spacing.xs,
  },
});
