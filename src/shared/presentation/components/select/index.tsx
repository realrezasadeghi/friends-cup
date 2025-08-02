import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    FadeIn,
    FadeOut,
    SlideInDown,
    SlideOutDown,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { BorderRadius, Colors, Shadows, Spacing, Typography } from '../../theme';

const { height: screenHeight } = Dimensions.get('window');

interface Option {
  value: string | number;
  label: string;
  icon?: string;
}

interface AnimatedSelectProps {
  label: string;
  value: string | number;
  onValueChange: (value: string | number) => void;
  options: Option[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  icon?: string;
}

export const AnimatedSelect: React.FC<AnimatedSelectProps> = ({
  label,
  value,
  onValueChange,
  options,
  placeholder = 'Select an option',
  error,
  required,
  icon,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const rotation = useSharedValue(0);

  const selectedOption = options.find((opt) => opt.value === value);

  React.useEffect(() => {
    rotation.value = withSpring(modalVisible ? 180 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [modalVisible]);

  const chevronAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  const handleSelect = (optionValue: string | number) => {
    onValueChange(optionValue);
    setModalVisible(false);
  };

  const renderOption = ({ item }: { item: Option }) => {
    const isSelected = item.value === value;

    return (
      <TouchableOpacity
        style={[styles.optionItem, isSelected && styles.selectedOption]}
        onPress={() => handleSelect(item.value)}
        activeOpacity={0.7}
      >
        {item.icon && (
          <MaterialCommunityIcons
            name={item.icon as any}
            size={20}
            color={isSelected ? Colors.primary[500] : Colors.neutral[600]}
            style={styles.optionIcon}
          />
        )}
        <Text
          style={[styles.optionText, isSelected && styles.selectedOptionText]}
        >
          {item.label}
        </Text>
        {isSelected && (
          <MaterialCommunityIcons
            name="check"
            size={20}
            color={Colors.primary[500]}
            style={styles.checkIcon}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>

      <TouchableOpacity
        style={[styles.selector, error && styles.selectorError]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        {icon && (
          <MaterialCommunityIcons
            name={icon as any}
            size={20}
            color={Colors.neutral[600]}
            style={styles.leftIcon}
          />
        )}

        <Text
          style={[styles.selectorText, !selectedOption && styles.placeholder]}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </Text>

        <Animated.View style={chevronAnimatedStyle}>
          <MaterialCommunityIcons
            name="chevron-down"
            size={24}
            color={Colors.neutral[600]}
          />
        </Animated.View>
      </TouchableOpacity>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        onRequestClose={() => setModalVisible(false)}
      >
        <Animated.View
          style={styles.modalOverlay}
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
        >
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            activeOpacity={1}
            onPress={() => setModalVisible(false)}
          />

          <Animated.View
            style={styles.modalContent}
            entering={SlideInDown.springify()}
            exiting={SlideOutDown.springify()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={Colors.neutral[700]}
                />
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => String(item.value)}
              renderItem={renderOption}
              style={styles.optionsList}
              showsVerticalScrollIndicator={false}
            />
          </Animated.View>
        </Animated.View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral[700],
    marginBottom: Spacing.sm,
  },
  required: {
    color: Colors.error.main,
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.neutral[300],
    borderRadius: BorderRadius.base,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.neutral[50],
  },
  selectorError: {
    borderColor: Colors.error.main,
  },
  leftIcon: {
    marginRight: Spacing.sm,
  },
  selectorText: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[900],
  },
  placeholder: {
    color: Colors.neutral[400],
  },
  errorText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.error.main,
    marginTop: Spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.neutral[0],
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: screenHeight * 0.7,
    ...Shadows.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  modalTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
  },
  optionsList: {
    paddingVertical: Spacing.sm,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  selectedOption: {
    backgroundColor: Colors.primary[50],
  },
  optionIcon: {
    marginRight: Spacing.sm,
  },
  optionText: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[900],
  },
  selectedOptionText: {
    color: Colors.primary[700],
    fontFamily: Typography.fontFamily.medium,
  },
  checkIcon: {
    marginLeft: Spacing.sm,
  },
});
