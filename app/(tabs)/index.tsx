import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

// Components

// Theme
import {
  BorderRadius,
  Colors,
  Spacing,
  Typography,
} from '@/src/shared/presentation/theme';

// ViewModel
import { Tournament } from '@/src/modules/tournament/domain/models/tournament';
import { useTournamentViewModel } from '@/src/modules/tournament/presentation';
import { TournamentCard } from '@/src/modules/tournament/presentation/components';
import {
  AnimatedButton,
  AnimatedCard,
  AnimatedEmptyState,
  AnimatedFAB,
  AnimatedSkeleton,
} from '@/src/shared/presentation/components';

// Statistics Card Component
const StatCard = ({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: string;
  color: string;
}) => (
  <AnimatedCard style={styles.statCard}>
    <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
      <MaterialCommunityIcons name={icon as any} size={24} color={color} />
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statTitle} numberOfLines={1}>
      {title}
    </Text>
  </AnimatedCard>
);

// Loading Skeleton
const LoadingSkeleton = () => (
  <View style={styles.skeletonContainer}>
    <View style={styles.statsRow}>
      {[1, 2, 3].map((i) => (
        <View key={i} style={styles.statCard}>
          <AnimatedSkeleton width={48} height={48} borderRadius={24} />
          <AnimatedSkeleton width={40} height={24} style={{ marginTop: 8 }} />
          <AnimatedSkeleton width={60} height={16} style={{ marginTop: 4 }} />
        </View>
      ))}
    </View>
    {[1, 2, 3].map((i) => (
      <View key={i} style={styles.skeletonCard}>
        <AnimatedSkeleton width="100%" height={100} />
      </View>
    ))}
  </View>
);

export default function HomeScreen() {
  const router = useRouter();
  const scrollY = useSharedValue(0);

  const { tournaments, statistics, isTournamentsLoading, refetchTournament } =
    useTournamentViewModel();

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [0, 100],
      [0, -100],
      Extrapolate.CLAMP,
    );

    const opacity = interpolate(
      scrollY.value,
      [0, 50, 100],
      [1, 0.5, 0],
      Extrapolate.CLAMP,
    );

    return {
      transform: [{ translateY }],
      opacity,
    };
  });

  const handleCreateTournament = () => {
    router.push('/tournament/create');
  };

  const handleTournamentPress = (tournamentId: string) => {
    // router.push(`/tournament/${tournamentId}`);
  };

  const renderHeader = () => (
    <Animated.View style={[styles.headerContent, headerAnimatedStyle]}>
      <View style={styles.greetingSection}>
        <Text style={styles.greeting}>Welcome back! 👋</Text>
        <Text style={styles.headerTitle}>Your Tournaments</Text>
      </View>

      <View style={styles.statsRow}>
        <StatCard
          title="Active"
          value={statistics.active}
          icon="play-circle"
          color={Colors.success.main}
        />
        <StatCard
          title="Completed"
          value={statistics.completed}
          icon="check-circle"
          color={Colors.info.main}
        />
        <StatCard
          title="Total"
          value={statistics.total}
          icon="trophy"
          color={Colors.primary['500']}
        />
      </View>
    </Animated.View>
  );

  const renderTournament = ({
    item,
    index,
  }: {
    item: Tournament;
    index: number;
  }) => (
    <TournamentCard
      index={index}
      tournament={item}
      totalMatches={20} // This should come from actual data
      completedMatches={10} // This should come from actual data
      onPress={() => handleTournamentPress(item.id)}
    />
  );

  const renderEmpty = () => (
    <AnimatedEmptyState
      icon="trophy-outline"
      title="No tournaments yet"
      description="Create your first tournament and start organizing matches with your friends!"
      action={
        <AnimatedButton
          icon="plus"
          size="large"
          title="Create Tournament"
          onPress={handleCreateTournament}
        />
      }
    />
  );

  if (isTournamentsLoading && tournaments.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <LoadingSkeleton />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.FlatList
        data={tournaments}
        keyExtractor={(item) => item.id}
        renderItem={renderTournament}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={[
          styles.listContent,
          tournaments?.length === 0 && styles.emptyContent,
        ]}
        refreshControl={
          <RefreshControl
            onRefresh={refetchTournament}
            tintColor={Colors.primary['500']}
            refreshing={isTournamentsLoading}
          />
        }
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      />

      {tournaments?.length > 0 && (
        <AnimatedFAB
          icon="plus"
          onPress={handleCreateTournament}
          visible={scrollY.value < 100}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },
  headerContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  greetingSection: {
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral['600'],
  },
  headerTitle: {
    fontSize: Typography.fontSize['3xl'],
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral['900'],
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.base,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: Typography.fontSize['2xl'],
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral['900'],
  },
  statTitle: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral['600'],
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyContent: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  skeletonContainer: {},
  skeletonCard: {
    marginBottom: Spacing.base,
    padding: Spacing.base,
    backgroundColor: Colors.neutral['0'],
    borderRadius: BorderRadius.md,
  },
});
