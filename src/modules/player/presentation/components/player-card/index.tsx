import { AnimatedCard } from '@/src/shared/presentation';
import {
  BorderRadius,
  Colors,
  Spacing,
  Typography,
} from '@/src/shared/presentation/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutUp,
  Layout,
} from 'react-native-reanimated';
import { Player } from '../../../domain/models';

interface PlayerCardProps {
  player: Player;
  onPress: () => void;
  index?: number;
  showStats?: boolean;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
  player,
  onPress,
  index = 0,
  showStats = true,
}) => {
  const winRate =
    player.stats.totalMatches > 0
      ? ((player.stats.wins / player.stats.totalMatches) * 100).toFixed(0)
      : 0;

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 50).springify()}
      exiting={FadeOutUp.springify()}
      layout={Layout.springify()}
    >
      <AnimatedCard onPress={onPress} style={styles.card}>
        <View style={styles.header}>
          <View
            style={[styles.avatar, { backgroundColor: player.avatarColor }]}
          >
            <Text style={styles.avatarText}>
              {player.name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.name}>{player.name}</Text>
            {player.nickname && (
              <Text style={styles.nickname}>"{player.nickname}"</Text>
            )}
          </View>

          {player.stats.tournamentsWon > 0 && (
            <View style={styles.trophies}>
              <MaterialCommunityIcons
                name="trophy"
                size={20}
                color={Colors.accent.gold}
              />
              <Text style={styles.trophyCount}>
                {player.stats.tournamentsWon}
              </Text>
            </View>
          )}
        </View>

        {showStats && player.stats.totalMatches > 0 && (
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{player.stats.totalMatches}</Text>
              <Text style={styles.statLabel}>Matches</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statValue}>{player.stats.wins}</Text>
              <Text style={styles.statLabel}>Wins</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statValue}>{winRate}%</Text>
              <Text style={styles.statLabel}>Win Rate</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {player.stats.goalsScored - player.stats.goalsConceded > 0
                  ? '+'
                  : ''}
                {player.stats.goalsScored - player.stats.goalsConceded}
              </Text>
              <Text style={styles.statLabel}>GD</Text>
            </View>
          </View>
        )}
      </AnimatedCard>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.base,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: Typography.fontSize['2xl'],
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[0],
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
  },
  nickname: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
    fontStyle: 'italic',
  },
  trophies: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent.gold + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  trophyCount: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.accent.gold,
    marginLeft: 4,
  },
  stats: {
    flexDirection: 'row',
    marginTop: Spacing.base,
    paddingTop: Spacing.base,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[100],
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
  },
  statLabel: {
    fontSize: Typography.fontSize.xs,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[500],
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.neutral[200],
    marginVertical: Spacing.xs,
  },
});
