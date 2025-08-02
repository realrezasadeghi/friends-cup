import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { forwardRef, useImperativeHandle } from 'react';
import {
    Dimensions,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { BorderRadius, Colors, Shadows, Spacing, Typography } from '../../theme';

const { height: screenHeight } = Dimensions.get('window');

export interface BottomSheetRef {
  open: () => void;
  close: () => void;
}

interface AnimatedBottomSheetProps {
  title?: string;
  children: React.ReactNode;
  snapPoints?: number[];
  onClose?: () => void;
}

export const AnimatedBottomSheet = forwardRef<
  BottomSheetRef,
  AnimatedBottomSheetProps
>(({ title, children, snapPoints = [0.5], onClose }, ref) => {
  const [visible, setVisible] = React.useState(false);
  const translateY = useSharedValue(screenHeight);
  const context = useSharedValue({ y: 0 });
  
  const maxHeight = screenHeight * Math.max(...snapPoints);
  
  const open = () => {
    setVisible(true);
    translateY.value = withSpring(screenHeight - maxHeight, {
      damping: 20,
      stiffness: 90,
    });
  };
  
  const close = () => {
    translateY.value = withTiming(screenHeight, { duration: 300 }, () => {
      runOnJS(setVisible)(false);
      onClose?.();
    });
  };
  
  useImperativeHandle(ref, () => ({
    open,
    close,
  }));
  
  const gesture = Gesture.Pan()
    .onStart(() => {
      context.value = { y: translateY.value };
    })
    .onUpdate((event) => {
      translateY.value = Math.max(
        context.value.y + event.translationY,
        screenHeight - maxHeight
      );
    })
    .onEnd((event) => {
      if (event.velocityY > 500) {
        close();
      } else {
        const snapTo = screenHeight - maxHeight;
        translateY.value = withSpring(snapTo, {
          damping: 20,
          stiffness: 90,
        });
      }
    });
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });
  
  const backdropAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateY.value,
      [screenHeight - maxHeight, screenHeight],
      [1, 0]
    );
    
    return {
      opacity: opacity * 0.5,
    };
  });

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={close}
    >
      <View style={StyleSheet.absoluteFillObject}>
        <TouchableOpacity
          style={StyleSheet.absoluteFillObject}
          activeOpacity={1}
          onPress={close}
        >
          <Animated.View
            style={[styles.backdrop, backdropAnimatedStyle]}
          />
        </TouchableOpacity>
        
        <GestureDetector gesture={gesture}>
          <Animated.View style={[styles.sheet, animatedStyle]}>
            <View style={styles.handle} />
            
            {title && (
              <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <TouchableOpacity onPress={close}>
                  <MaterialCommunityIcons
                    name="close"
                    size={24}
                    color={Colors.neutral[700]}
                  />
                </TouchableOpacity>
              </View>
            )}
            
            <View style={styles.content}>{children}</View>
          </Animated.View>
        </GestureDetector>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.neutral[900],
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.neutral[0],
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    minHeight: 200,
    ...Shadows.lg,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.neutral[300],
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  title: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
});