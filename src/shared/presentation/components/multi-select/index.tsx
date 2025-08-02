import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  Layout,
  SlideInDown,
  SlideOutDown,
} from 'react-native-reanimated';
import {
  BorderRadius,
  Colors,
  Shadows,
  Spacing,
  Typography,
} from '../../theme';
import { AnimatedButton } from '../button';
import { AnimatedCheckbox } from '../checkbox';

const { height: screenHeight } = Dimensions.get('window');
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface Option {
  value: string;
  label: string;
}

interface AnimatedMultiSelectProps {
  label: string;
  selectedValues: string[];
  onSelectionChange: (values: string[]) => void;
  options: Option[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  helperText?: string;
  searchable?: boolean;
  maxSelection?: number;
}

const Chip = ({ label, onRemove }: { label: string; onRemove: () => void }) => (
  <AnimatedTouchable
    style={styles.chip}
    onPress={onRemove}
    entering={FadeIn.springify()}
    exiting={FadeOut.springify()}
    layout={Layout.springify()}
  >
    <Text style={styles.chipText}>{label}</Text>
    <MaterialCommunityIcons
      name="close-circle"
      size={16}
      color={Colors.neutral[600]}
    />
  </AnimatedTouchable>
);

export const AnimatedMultiSelect: React.FC<AnimatedMultiSelectProps> = ({
  label,
  selectedValues,
  onSelectionChange,
  options,
  placeholder = 'Select options',
  error,
  required,
  helperText,
  searchable = true,
  maxSelection,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tempSelection, setTempSelection] = useState<string[]>([]);

  const filteredOptions = searchable
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : options;

  const displayText =
    selectedValues.length > 0
      ? `${selectedValues.length} selected`
      : placeholder;

  const handleOpenModal = () => {
    setTempSelection([...selectedValues]);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSearchQuery('');
  };

  const handleConfirm = () => {
    onSelectionChange(tempSelection);
    handleCloseModal();
  };

  const handleToggleOption = (value: string) => {
    if (tempSelection.includes(value)) {
      setTempSelection(tempSelection.filter((v) => v !== value));
    } else {
      if (!maxSelection || tempSelection.length < maxSelection) {
        setTempSelection([...tempSelection, value]);
      }
    }
  };

  const handleRemoveChip = (value: string) => {
    onSelectionChange(selectedValues.filter((v) => v !== value));
  };

  const renderOption = ({ item }: { item: Option }) => {
    const isSelected = tempSelection.includes(item.value);

    return (
      <TouchableOpacity
        style={[styles.optionItem, isSelected && styles.selectedOptionItem]}
        onPress={() => handleToggleOption(item.value)}
        activeOpacity={0.7}
      >
        <Text
          style={[styles.optionText, isSelected && styles.selectedOptionText]}
        >
          {item.label}
        </Text>
        <AnimatedCheckbox
          checked={isSelected}
          onToggle={() => handleToggleOption(item.value)}
          size={20}
        />
      </TouchableOpacity>
    );
  };

  console.log({ selectedValues });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>

      <TouchableOpacity
        style={[styles.selector, error && styles.selectorError]}
        onPress={handleOpenModal}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.selectorText,
            selectedValues.length === 0 && styles.placeholder,
          ]}
        >
          {displayText}
        </Text>
        <MaterialCommunityIcons
          name="chevron-down"
          size={24}
          color={Colors.neutral[600]}
        />
      </TouchableOpacity>

      {selectedValues?.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsContainer}
        >
          {selectedValues?.map((value) => {
            const option = options.find((opt) => opt.value === value);
            if (!option) return null;

            return (
              <Chip
                key={value}
                label={option.label}
                onRemove={() => handleRemoveChip(value)}
              />
            );
          })}
        </ScrollView>
      )}

      {helperText && !error && (
        <Text style={styles.helperText}>{helperText}</Text>
      )}

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        onRequestClose={handleCloseModal}
      >
        <Animated.View
          style={styles.modalOverlay}
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
        >
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            activeOpacity={1}
            onPress={handleCloseModal}
          />

          <Animated.View
            style={styles.modalContent}
            entering={SlideInDown.springify()}
            exiting={SlideOutDown.springify()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label}</Text>
              <TouchableOpacity onPress={handleCloseModal}>
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={Colors.neutral[700]}
                />
              </TouchableOpacity>
            </View>

            {searchable && (
              <View style={styles.searchContainer}>
                <MaterialCommunityIcons
                  name="magnify"
                  size={20}
                  color={Colors.neutral[500]}
                />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholderTextColor={Colors.neutral[400]}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <MaterialCommunityIcons
                      name="close-circle"
                      size={20}
                      color={Colors.neutral[500]}
                    />
                  </TouchableOpacity>
                )}
              </View>
            )}

            <View style={styles.selectionInfo}>
              <Text style={styles.selectionText}>
                {tempSelection.length} selected
                {maxSelection && ` (max ${maxSelection})`}
              </Text>
              <TouchableOpacity
                onPress={() => setTempSelection([])}
                disabled={tempSelection.length === 0}
              >
                <Text
                  style={[
                    styles.clearText,
                    tempSelection.length === 0 && styles.clearTextDisabled,
                  ]}
                >
                  Clear all
                </Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={filteredOptions}
              keyExtractor={(item) => item.value}
              renderItem={renderOption}
              style={styles.optionsList}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <Text style={styles.emptyText}>No options found</Text>
              }
            />

            <View style={styles.modalFooter}>
              <AnimatedButton
                title="Cancel"
                onPress={handleCloseModal}
                variant="outline"
                style={styles.footerButton}
              />
              <AnimatedButton
                title="Confirm"
                onPress={handleConfirm}
                style={styles.footerButton}
              />
            </View>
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
    justifyContent: 'space-between',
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
  selectorText: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[900],
  },
  placeholder: {
    color: Colors.neutral[400],
  },
  chipsContainer: {
    marginTop: Spacing.sm,
    flexDirection: 'row',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary[100],
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
  },
  chipText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.primary[700],
    marginRight: Spacing.xs,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.neutral[0],
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: screenHeight * 0.8,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral[100],
    borderRadius: BorderRadius.base,
    paddingHorizontal: Spacing.md,
    marginHorizontal: Spacing.base,
    marginTop: Spacing.base,
  },
  searchInput: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[900],
  },
  selectionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
  },
  selectionText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral[600],
  },
  clearText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.primary[500],
  },
  clearTextDisabled: {
    color: Colors.neutral[400],
  },
  optionsList: {
    flex: 1,
    paddingVertical: Spacing.sm,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[100],
  },
  selectedOptionItem: {
    backgroundColor: Colors.primary[50],
  },
  optionText: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[900],
    marginRight: Spacing.sm,
  },
  selectedOptionText: {
    color: Colors.primary[700],
    fontFamily: Typography.fontFamily.medium,
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.neutral[500],
    paddingVertical: Spacing.xl,
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: Spacing.base,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
    gap: Spacing.sm,
  },
  footerButton: {
    flex: 1,
  },
});
