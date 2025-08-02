import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TextInput } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import {
  AnimatedButton,
  AnimatedEmptyState,
  AnimatedFAB,
} from '@/src/shared/presentation';

// Theme
import {
  BorderRadius,
  Colors,
  Spacing,
  Typography,
} from '@/src/shared/presentation/theme';

// ViewModels & Components
import {
  PlayerCard,
  usePlayerViewModel,
} from '@/src/modules/player/presentation';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export default function PlayersScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');
  const searchFocus = useSharedValue(0);

  const { players, isPlayersLoading } = usePlayerViewModel();

  const filteredPlayers = searchQuery ? searchPlayers(searchQuery) : players;

  const searchAnimatedStyle = useAnimatedStyle(() => {
    return {
      borderColor: withTiming(
        searchFocus.value ? Colors.primary[500] : Colors.neutral[300],
        { duration: 200 },
      ),
    };
  });

  const handleCreatePlayer = () => {
    router.push('/player/create');
  };

  const handlePlayerPress = (playerId: string) => {
    router.push(`/player/${playerId}`);
  };

  const renderHeader = () => (
    <Animated.View entering={FadeIn.springify()}>
      <Text style={styles.title}>Players</Text>
      <Text style={styles.subtitle}>Manage your tournament participants</Text>

      <AnimatedTextInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search players..."
        onFocus={() => (searchFocus.value = 1)}
        onBlur={() => (searchFocus.value = 0)}
        placeholderTextColor={Colors.neutral[400]}
        style={[styles.searchInput, searchAnimatedStyle]}
      />
    </Animated.View>
  );

  const renderPlayer = ({ item, index }: { item: any; index: number }) => (
    <PlayerCard
      player={item}
      index={index}
      onPress={() => handlePlayerPress(item.id)}
    />
  );

  const renderEmpty = () => (
    <AnimatedEmptyState
      title="No players yet"
      description="Add players to start creating tournaments"
      icon="account-group-outline"
      action={
        <AnimatedButton
          icon="plus"
          size="large"
          title="Add Player"
          onPress={handleCreatePlayer}
        />
      }
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={filteredPlayers}
        renderItem={renderPlayer}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmpty}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={[
          styles.listContent,
          filteredPlayers.length === 0 && styles.emptyContent,
        ]}
        showsVerticalScrollIndicator={false}
      />
      {players.length && (
        <AnimatedFAB icon="plus" onPress={handleCreatePlayer} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
    marginBottom: Spacing.lg,
  },
  searchInput: {
    backgroundColor: Colors.neutral[0],
    borderWidth: 1,
    borderRadius: BorderRadius.base,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[900],
    marginBottom: Spacing.lg,
  },
  listContent: {
    padding: Spacing.lg,
  },
  emptyContent: {
    flex: 1,
  },
});
