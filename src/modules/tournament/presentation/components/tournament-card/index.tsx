import {
  AnimatedCard,
  AnimatedProgressBar,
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
  FadeInDown,
  FadeOutUp,
  Layout,
} from 'react-native-reanimated';
import {
  Tournament,
  TournamentStatus,
  TournamentType,
} from '../../../domain/models/tournament';

interface TournamentCardProps {
  tournament: Tournament;
  onPress: () => void;
  index?: number;
  completedMatches?: number;
  totalMatches?: number;
}

export const TournamentCard: React.FC<TournamentCardProps> = ({
  tournament,
  onPress,
  index = 0,
  completedMatches = 0,
  totalMatches = 0,
}) => {
  const getStatusConfig = () => {
    switch (tournament.status) {
      case TournamentStatus.ACTIVE:
        return {
          color: Colors.success.main,
          backgroundColor: Colors.success.light + '20',
          icon: 'play-circle',
          text: 'Active',
        };
      case TournamentStatus.COMPLETED:
        return {
          color: Colors.info.main,
          backgroundColor: Colors.info.light + '20',
          icon: 'check-circle',
          text: 'Completed',
        };
      case TournamentStatus.DRAFT:
        return {
          color: Colors.warning.main,
          backgroundColor: Colors.warning.light + '20',
          icon: 'pencil-circle',
          text: 'Draft',
        };
      case TournamentStatus.CANCELLED:
        return {
          color: Colors.error.main,
          backgroundColor: Colors.error.light + '20',
          icon: 'close-circle',
          text: 'Cancelled',
        };
    }
  };

  const getTypeIcon = () => {
    switch (tournament.type) {
      case TournamentType.ROUND_ROBIN:
        return 'rotate-3d-variant';
      case TournamentType.KNOCKOUT:
        return 'tournament';
      case TournamentType.LEAGUE:
        return 'trophy';
      case TournamentType.GROUP_KNOCKOUT:
        return 'trophy-variant';
      default:
        return 'trophy';
    }
  };

  const statusConfig = getStatusConfig();
  
  const progress = totalMatches > 0 ? completedMatches / totalMatches : 0;

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100).springify()}
      exiting={FadeOutUp.springify()}
      layout={Layout.springify()}
    >
      <AnimatedCard onPress={onPress} style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name={getTypeIcon() as any}
              size={32}
              color={Colors.primary[500]}
            />
          </View>

          <View style={styles.content}>
            <Text style={styles.title} numberOfLines={1}>
              {tournament.name}
            </Text>

            {tournament.description && (
              <Text style={styles.description} numberOfLines={1}>
                {tournament.description}
              </Text>
            )}

            <View style={styles.meta}>
              <View style={styles.metaItem}>
                <MaterialCommunityIcons
                  name="account-group"
                  size={16}
                  color={Colors.neutral[500]}
                />
                <Text style={styles.metaText}>
                  {tournament.participantIds.length} players
                </Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: statusConfig.backgroundColor },
                ]}
              >
                <MaterialCommunityIcons
                  name={statusConfig.icon as any}
                  size={14}
                  color={statusConfig.color}
                />
                <Text
                  style={[styles.statusText, { color: statusConfig.color }]}
                >
                  {statusConfig.text}
                </Text>
              </View>
            </View>
          </View>

          <MaterialCommunityIcons
            name="chevron-right"
            size={24}
            color={Colors.neutral[400]}
          />
        </View>

        {tournament.status === TournamentStatus.ACTIVE && totalMatches > 0 && (
          <View style={styles.progressSection}>
            <AnimatedProgressBar
              progress={progress}
              height={6}
              showLabel={false}
            />
            <Text style={styles.progressText}>
              {completedMatches}/{totalMatches} matches completed
            </Text>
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
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
    marginBottom: 2,
  },
  description: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
    marginBottom: Spacing.xs,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[500],
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  statusText: {
    fontSize: Typography.fontSize.xs,
    fontFamily: Typography.fontFamily.medium,
  },
  progressSection: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[100],
  },
  progressText: {
    fontSize: Typography.fontSize.xs,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[500],
    marginTop: Spacing.xs,
  },
});
