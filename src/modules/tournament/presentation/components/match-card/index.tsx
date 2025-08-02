import {
  AnimatedButton,
  AnimatedCard,
} from '@/src/shared/presentation/components';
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
  FadeInRight,
  FadeOutLeft,
  Layout,
} from 'react-native-reanimated';
import { Match, MatchStatus } from '../../../domain/models/match';

interface MatchCardProps {
  match: Match;
  homePlayerName: string;
  awayPlayerName: string;
  onPress: () => void;
  onRecordScore?: () => void;
  index?: number;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  match,
  homePlayerName,
  awayPlayerName,
  onPress,
  onRecordScore,
  index = 0,
}) => {
  const isCompleted = match.status === MatchStatus.COMPLETED;
  const isScheduled = match.status === MatchStatus.SCHEDULED;
  const isInProgress = match.status === MatchStatus.IN_PROGRESS;

  const getWinner = () => {
    if (
      !isCompleted ||
      match.homeScore === undefined ||
      match.awayScore === undefined
    ) {
      return null;
    }

    if (match.homeScore > match.awayScore) return 'home';
    if (match.awayScore > match.homeScore) return 'away';
    return 'draw';
  };

  const winner = getWinner();

  return (
    <Animated.View
      entering={FadeInRight.delay(index * 50).springify()}
      exiting={FadeOutLeft.springify()}
      layout={Layout.springify()}
    >
      <AnimatedCard onPress={onPress} style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.round}>Round {match.round}</Text>

          {isCompleted && (
            <View style={styles.completedBadge}>
              <MaterialCommunityIcons
                name="check"
                size={12}
                color={Colors.success.main}
              />
              <Text style={styles.completedText}>Completed</Text>
            </View>
          )}

          {isInProgress && (
            <View style={[styles.completedBadge, styles.inProgressBadge]}>
              <MaterialCommunityIcons
                name="play"
                size={12}
                color={Colors.warning.main}
              />
              <Text style={[styles.completedText, styles.inProgressText]}>
                In Progress
              </Text>
            </View>
          )}
        </View>

        <View style={styles.matchContent}>
          {/* Home Team */}
          <View style={[styles.team, winner === 'home' && styles.winnerTeam]}>
            <View style={styles.playerInfo}>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: Colors.primary['500'] },
                ]}
              >
                <Text style={styles.avatarText}>
                  {homePlayerName.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text
                style={[
                  styles.playerName,
                  winner === 'home' && styles.winnerName,
                ]}
              >
                {homePlayerName}
              </Text>
            </View>

            {isCompleted && (
              <Text
                style={[styles.score, winner === 'home' && styles.winnerScore]}
              >
                {match.homeScore}
              </Text>
            )}
          </View>

          {/* VS or Score Separator */}
          <View style={styles.separator}>
            <Text style={styles.separatorText}>{isCompleted ? '-' : 'VS'}</Text>
          </View>

          {/* Away Team */}
          <View style={[styles.team, winner === 'away' && styles.winnerTeam]}>
            {isCompleted && (
              <Text
                style={[styles.score, winner === 'away' && styles.winnerScore]}
              >
                {match.awayScore}
              </Text>
            )}

            <View style={[styles.playerInfo, styles.awayPlayerInfo]}>
              <Text
                style={[
                  styles.playerName,
                  winner === 'away' && styles.winnerName,
                ]}
              >
                {awayPlayerName}
              </Text>
              <View
                style={[styles.avatar, { backgroundColor: Colors.error.main }]}
              >
                <Text style={styles.avatarText}>
                  {awayPlayerName.charAt(0).toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Additional Info */}
        {isCompleted && (
          <View style={styles.extraInfo}>
            <MaterialCommunityIcons
              name="timer-outline"
              size={14}
              color={Colors.neutral['500']}
            />
            <Text style={styles.extraInfoText}>After overtime</Text>
          </View>
        )}

        {/* Action Button */}
        {isScheduled && onRecordScore && (
          <AnimatedButton
            title="Record Score"
            onPress={onRecordScore}
            size="small"
            variant="secondary"
            fullWidth
            style={{ marginTop: Spacing.md }}
          />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  round: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral['600'],
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    backgroundColor: Colors.success.light + '20',
    borderRadius: BorderRadius.full,
  },
  inProgressBadge: {
    backgroundColor: Colors.warning.light + '20',
  },
  completedText: {
    fontSize: Typography.fontSize.xs,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.success.main,
    marginLeft: 4,
  },
  inProgressText: {
    color: Colors.warning.main,
  },
  matchContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  team: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  winnerTeam: {
    opacity: 1,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  awayPlayerInfo: {
    justifyContent: 'flex-end',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: Spacing.sm,
  },
  avatarText: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral['0'],
  },
  playerName: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral['700'],
  },
  winnerName: {
    color: Colors.neutral['900'],
    fontFamily: Typography.fontFamily.bold,
  },
  score: {
    fontSize: Typography.fontSize['2xl'],
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral['600'],
    minWidth: 40,
    textAlign: 'center',
  },
  winnerScore: {
    color: Colors.neutral['900'],
  },
  separator: {
    paddingHorizontal: Spacing.base,
  },
  separatorText: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral['400'],
  },
  extraInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral['100'],
  },
  extraInfoText: {
    fontSize: Typography.fontSize.xs,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral['500'],
    marginLeft: 4,
  },
});
