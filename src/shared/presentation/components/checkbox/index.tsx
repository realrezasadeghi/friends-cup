import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { Colors } from '../../theme';

interface AnimatedCheckboxProps {
  checked: boolean;
  onToggle: () => void;
  size?: number;
  checkedColor?: string;
  uncheckedColor?: string;
}

export const AnimatedCheckbox: React.FC<AnimatedCheckboxProps> = ({
  checked,
  onToggle,
  size = 24,
  checkedColor = Colors.primary[500],
  uncheckedColor = Colors.neutral[400],
}) => {
  const scale = useSharedValue(checked ? 1 : 0);

  React.useEffect(() => {
    scale.value = withSpring(checked ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [checked]);

  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolate(
      scale.value,
      [0, 1],
      [0, 1],
      Extrapolate.CLAMP,
    );

    return {
      backgroundColor: checked ? checkedColor : 'transparent',
      borderColor: checked ? checkedColor : uncheckedColor,
    };
  });

  const animatedIconStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: scale.value,
    };
  });

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onToggle}>
      <Animated.View
        style={[
          styles.container,
          {
            width: size,
            height: size,
            borderRadius: size * 0.2,
          },
          animatedContainerStyle,
        ]}
      >
        <Animated.View style={animatedIconStyle}>
          <MaterialCommunityIcons
            name="check"
            size={size * 0.7}
            color={Colors.neutral[0]}
          />
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
