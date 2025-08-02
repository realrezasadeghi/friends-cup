import { Colors, Spacing, Typography } from '@/src/shared/presentation/theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';

interface StandingRowProps {
  position: number;
  playerName: string;
  stats: {
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalsFor: number;
    goalsAgainst: number;
    points: number;
  };
  isHeader?: boolean;
  index?: number;
}

export const StandingRow: React.FC<StandingRowProps> = ({
  position,
  playerName,
  stats,
  isHeader = false,
  index = 0,
}) => {
  const goalDifference = stats.goalsFor - stats.goalsAgainst;

  const getPositionColor = () => {
    if (position === 1) return Colors.accent.gold;
    if (position === 2) return Colors.accent.silver;
    if (position === 3) return Colors.accent.bronze;
    return Colors.neutral[600];
  };

  if (isHeader) {
    return (
      <View style={[styles.row, styles.headerRow]}>
        <Text style={[styles.position, styles.headerText]}>#</Text>
        <Text style={[styles.player, styles.headerText]}>Player</Text>
        <Text style={[styles.stat, styles.headerText]}>P</Text>
        <Text style={[styles.stat, styles.headerText]}>W</Text>
        <Text style={[styles.stat, styles.headerText]}>D</Text>
        <Text style={[styles.stat, styles.headerText]}>L</Text>
        <Text style={[styles.stat, styles.headerText]}>GD</Text>
        <Text style={[styles.stat, styles.headerText, styles.points]}>Pts</Text>
      </View>
    );
  }

  return (
    <Animated.View
      entering={FadeInRight.delay(index * 50).springify()}
      exiting={FadeOutLeft.springify()}
    >
      <View
        style={[
          styles.row,
          position <= 3 && styles.topPositionRow,
          index % 2 === 0 && styles.evenRow,
        ]}
      >
        <View
          style={[
            styles.positionBadge,
            { backgroundColor: getPositionColor() },
          ]}
        >
          <Text style={styles.positionText}>{position}</Text>
        </View>

        <Text style={styles.player} numberOfLines={1}>
          {playerName}
        </Text>

        <Text style={styles.stat}>{stats.played}</Text>
        <Text style={styles.stat}>{stats.won}</Text>
        <Text style={styles.stat}>{stats.drawn}</Text>
        <Text style={styles.stat}>{stats.lost}</Text>
        <Text
          style={[
            styles.stat,
            goalDifference > 0 && styles.positiveGD,
            goalDifference < 0 && styles.negativeGD,
          ]}
        >
          {goalDifference > 0 ? '+' : ''}
          {goalDifference}
        </Text>
        <Text style={[styles.stat, styles.points]}>{stats.points}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
  },
  headerRow: {
    backgroundColor: Colors.neutral[100],
    borderBottomWidth: 2,
    borderBottomColor: Colors.neutral[300],
  },
  evenRow: {
    backgroundColor: Colors.neutral[50],
  },
  topPositionRow: {
    backgroundColor: Colors.primary[50],
  },
  positionBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  position: {
    width: 32,
    textAlign: 'center',
  },
  positionText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[0],
  },
  player: {
    flex: 1,
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral[900],
    paddingRight: Spacing.sm,
  },
  stat: {
    width: 32,
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[700],
    textAlign: 'center',
  },
  points: {
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
  },
  headerText: {
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[700],
  },
  positiveGD: {
    color: Colors.success.main,
    fontFamily: Typography.fontFamily.medium,
  },
  negativeGD: {
    color: Colors.error.main,
    fontFamily: Typography.fontFamily.medium,
  },
});
