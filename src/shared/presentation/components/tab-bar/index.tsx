import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { Colors, Spacing, Typography } from '../../theme';

const { width } = Dimensions.get('window');

interface Tab {
  key: string;
  title: string;
  icon?: string;
}

interface AnimatedTabBarProps {
  tabs: Tab[];
  activeTab: number;
  onTabPress: (index: number) => void;
  style?: any;
}

export const AnimatedTabBar: React.FC<AnimatedTabBarProps> = ({
  tabs,
  activeTab,
  onTabPress,
  style,
}) => {
  const translateX = useSharedValue(activeTab * (width / tabs.length));

  React.useEffect(() => {
    translateX.value = withSpring(activeTab * (width / tabs.length), {
      damping: 20,
      stiffness: 150,
    });
  }, [activeTab]);

  const indicatorAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <View style={[styles.container, style]}>
      <View style={styles.tabBar}>
        {tabs.map((tab, index) => {
          const isActive = activeTab === index;

          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tab}
              onPress={() => onTabPress(index)}
              activeOpacity={0.7}
            >
              {tab.icon && (
                <MaterialCommunityIcons
                  name={tab.icon as any}
                  size={20}
                  color={isActive ? Colors.primary[500] : Colors.neutral[500]}
                  style={styles.tabIcon}
                />
              )}
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Animated.View
        style={[
          styles.indicator,
          { width: width / tabs.length },
          indicatorAnimatedStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.neutral[0],
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  tabBar: {
    flexDirection: 'row',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
  },
  tabIcon: {
    marginRight: Spacing.xs,
  },
  tabText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral[500],
  },
  activeTabText: {
    color: Colors.primary[500],
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    backgroundColor: Colors.primary[500],
  },
});
