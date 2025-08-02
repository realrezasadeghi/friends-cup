import { MaterialCommunityIcons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  Extrapolate,
  FadeInRight,
  FadeOutLeft,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import z from 'zod';

// Components
import {
  AnimatedButton,
  AnimatedCard,
  AnimatedInput,
  AnimatedMultiSelect,
  AnimatedProgressBar,
} from '@/src/shared/presentation';

// Theme
import {
  BorderRadius,
  Colors,
  Spacing,
  Typography,
} from '@/src/shared/presentation/theme';

// Domain
import { TournamentType } from '@/src/modules/tournament/domain';

// Presentation
import { usePlayerViewModel } from '@/src/modules/player/presentation';
import {
  createTournamentSchema,
  useTournamentViewModel,
} from '@/src/modules/tournament/presentation';

type CreateTournamentForm = z.infer<typeof createTournamentSchema>;

const TOTAL_STEPS = 4;

// Step Indicator Component
const StepIndicator = ({ currentStep }: { currentStep: number }) => {
  return (
    <View style={styles.stepIndicator}>
      <AnimatedProgressBar
        height={4}
        progressColor={Colors.primary[500]}
        progress={(currentStep + 1) / TOTAL_STEPS}
      />
      <Text style={styles.stepText}>
        Step {currentStep + 1} of {TOTAL_STEPS}
      </Text>
    </View>
  );
};

// Tournament Type Selection Component
const TournamentTypeCard = ({
  title,
  description,
  icon,
  selected,
  onPress,
}: {
  type: TournamentType;
  title: string;
  description: string;
  icon: string;
  selected: boolean;
  onPress: () => void;
}) => {
  const scale = useSharedValue(selected ? 1 : 0.95);

  React.useEffect(() => {
    scale.value = withSpring(selected ? 1 : 0.95);
  }, [selected]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: interpolate(scale.value, [0.95, 1], [0.7, 1], Extrapolate.CLAMP),
    };
  });

  return (
    <Animated.View style={[styles.typeCard, animatedStyle]}>
      <TouchableOpacity
        style={[styles.typeCardContent, selected && styles.selectedTypeCard]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View
          style={[
            styles.typeIconContainer,
            selected && styles.selectedTypeIcon,
          ]}
        >
          <MaterialCommunityIcons
            size={40}
            name={icon as any}
            color={selected ? Colors.primary[500] : Colors.neutral[500]}
          />
        </View>

        <Text style={[styles.typeTitle, selected && styles.selectedTypeTitle]}>
          {title}
        </Text>

        <Text style={styles.typeDescription}>{description}</Text>

        {selected && (
          <View style={styles.selectedBadge}>
            <MaterialCommunityIcons
              size={24}
              name="check-circle"
              color={Colors.primary[500]}
            />
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function CreateTournamentScreen() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const { players } = usePlayerViewModel();
  const { createTournament, isTournamentCreating } = useTournamentViewModel();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    trigger,
  } = useForm<CreateTournamentForm>({
    resolver: zodResolver(createTournamentSchema),
    defaultValues: {
      name: '',
      description: '',
      type: TournamentType.ROUND_ROBIN,
      participantIds: [],
      settings: {
        pointsForWin: 3,
        pointsForDraw: 1,
        pointsForLoss: 0,
        useAwayGoals: false,
        numberOfLegs: 1,
      },
    },
  });

  const tournamentTypes = [
    {
      type: TournamentType.ROUND_ROBIN,
      title: 'Round Robin',
      description: 'Everyone plays everyone',
      icon: 'rotate-3d-variant',
    },
    {
      type: TournamentType.KNOCKOUT,
      title: 'Knockout',
      description: 'Single elimination',
      icon: 'tournament',
    },
    {
      type: TournamentType.LEAGUE,
      title: 'League',
      description: 'Home and away matches',
      icon: 'trophy',
    },
    {
      type: TournamentType.GROUP_KNOCKOUT,
      title: 'Groups + Knockout',
      description: 'Group stage then knockout',
      icon: 'trophy-variant',
    },
  ];

  const selectedType = watch('type');
  const selectedPlayers = watch('participantIds');

  const validateStep = async () => {
    switch (currentStep) {
      case 0:
        return await trigger(['name', 'description']);
      case 1:
        return await trigger('type');
      case 2:
        return await trigger('participantIds');
      case 3:
        return await trigger('settings');
      default:
        return true;
    }
  };

  const handleNext = async () => {
    const isValid = await validateStep();
    if (isValid && currentStep < TOTAL_STEPS - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      return;
    }
    router.back();
  };

  const onSubmit = async (data: CreateTournamentForm) => {
    try {
      const tournament = await createTournament(data);
      if (tournament) {
        Alert.alert(
          'Success!',
          'Tournament created successfully',
          [
            {
              text: 'View Tournament',
              onPress: () => router.replace(`/tournament/${tournament.id}`),
            },
          ],
          { cancelable: false },
        );
      }
    } catch (error) {
      console.log('[CreateTournamentScreen] onSubmit :', error);
    }
  };

  console.log('participantIds', watch('participantIds'));

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Basic Info
        return (
          <Animated.View
            entering={FadeInRight.springify()}
            exiting={FadeOutLeft.springify()}
          >
            <Text style={styles.stepTitle}>Tournament Details</Text>
            <Text style={styles.stepSubtitle}>
              Let's start with the basic information
            </Text>

            <Controller
              control={control}
              name="name"
              rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <AnimatedInput
                  required
                  icon="trophy"
                  value={value}
                  onBlur={onBlur}
                  label="Tournament Name"
                  onChangeText={onChange}
                  error={errors.name?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value } }) => (
                <AnimatedInput
                  multiline
                  icon="text"
                  value={value}
                  onBlur={onBlur}
                  numberOfLines={3}
                  label="Description"
                  onChangeText={onChange}
                />
              )}
            />
          </Animated.View>
        );

      case 1: // Tournament Type
        return (
          <Animated.View
            entering={FadeInRight.springify()}
            exiting={FadeOutLeft.springify()}
          >
            <Text style={styles.stepTitle}>Tournament Format</Text>
            <Text style={styles.stepSubtitle}>
              Choose how the tournament will be played
            </Text>

            <Controller
              control={control}
              name="type"
              render={({ field: { onChange, value } }) => (
                <View style={styles.typeGrid}>
                  {tournamentTypes.map((type) => (
                    <TournamentTypeCard
                      key={type.type}
                      {...type}
                      selected={value === type.type}
                      onPress={() => onChange(type.type)}
                    />
                  ))}
                </View>
              )}
            />
          </Animated.View>
        );

      case 2: // Player Selection
        return (
          <Animated.View
            entering={FadeInRight.springify()}
            exiting={FadeOutLeft.springify()}
          >
            <Text style={styles.stepTitle}>Select Players</Text>
            <Text style={styles.stepSubtitle}>
              Choose participants for your tournament
            </Text>

            <Controller
              control={control}
              name="participantIds"
              render={({ field: { onChange, value } }) => (
                <>
                  <AnimatedCard style={styles.playerStats}>
                    <View style={styles.statItem}>
                      <Text style={styles.statValue}>{value.length}</Text>
                      <Text style={styles.statLabel}>Selected</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                      <Text style={styles.statValue}>{players?.length}</Text>
                      <Text style={styles.statLabel}>Available</Text>
                    </View>
                  </AnimatedCard>
                  <Text>{value}</Text>
                  <AnimatedMultiSelect
                    label="Players"
                    selectedValues={value || []}
                    onSelectionChange={onChange}
                    options={players?.map((player) => ({
                      value: player.id,
                      label: player.name,
                    }))}
                    placeholder="Select at least 2 players"
                    error={errors.participantIds?.message}
                    required
                    searchable
                  />
                </>
              )}
            />
          </Animated.View>
        );

      case 3: // Settings & Review
        return (
          <Animated.View
            entering={FadeInRight.springify()}
            exiting={FadeOutLeft.springify()}
          >
            <Text style={styles.stepTitle}>Tournament Settings</Text>
            <Text style={styles.stepSubtitle}>
              Configure scoring and review your tournament
            </Text>

            {(selectedType === TournamentType.ROUND_ROBIN ||
              selectedType === TournamentType.LEAGUE) && (
              <AnimatedCard style={styles.settingsCard}>
                <Text style={styles.settingsTitle}>Points System</Text>

                <View style={styles.settingsGrid}>
                  <Controller
                    control={control}
                    name="settings.pointsForWin"
                    render={({ field: { onChange, value } }) => (
                      <AnimatedInput
                        label="Win"
                        value={String(value)}
                        onChangeText={(text) => onChange(parseInt(text) || 0)}
                        keyboardType="numeric"
                        containerStyle={styles.settingsInput}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name="settings.pointsForDraw"
                    render={({ field: { onChange, value } }) => (
                      <AnimatedInput
                        label="Draw"
                        value={String(value)}
                        onChangeText={(text) => onChange(parseInt(text) || 0)}
                        keyboardType="numeric"
                        containerStyle={styles.settingsInput}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name="settings.pointsForLoss"
                    render={({ field: { onChange, value } }) => (
                      <AnimatedInput
                        label="Loss"
                        value={String(value)}
                        onChangeText={(text) => onChange(parseInt(text) || 0)}
                        keyboardType="numeric"
                        containerStyle={styles.settingsInput}
                      />
                    )}
                  />
                </View>
              </AnimatedCard>
            )}

            <AnimatedCard style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Tournament Summary</Text>

              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Name:</Text>
                <Text style={styles.summaryValue}>{watch('name')}</Text>
              </View>

              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Type:</Text>
                <Text style={styles.summaryValue}>
                  {tournamentTypes.find((t) => t.type === selectedType)?.title}
                </Text>
              </View>

              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Players:</Text>
                <Text style={styles.summaryValue}>
                  {selectedPlayers.length}
                </Text>
              </View>

              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Matches:</Text>
                <Text style={styles.summaryValue}>
                  {calculateTotalMatches(selectedType, selectedPlayers.length)}
                </Text>
              </View>
            </AnimatedCard>
          </Animated.View>
        );
    }
  };

  const calculateTotalMatches = (
    type: TournamentType,
    playerCount: number,
  ): number => {
    switch (type) {
      case TournamentType.ROUND_ROBIN:
        return (playerCount * (playerCount - 1)) / 2;
      case TournamentType.LEAGUE:
        return playerCount * (playerCount - 1);
      case TournamentType.KNOCKOUT:
        return playerCount - 1;
      default:
        return 0;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.headerButton}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color={Colors.neutral[700]}
          />
        </TouchableOpacity>

        <StepIndicator currentStep={currentStep} />

        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <MaterialCommunityIcons
            name="close"
            size={24}
            color={Colors.neutral[700]}
          />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {renderStepContent()}
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <AnimatedButton
          fullWidth
          title={
            currentStep === TOTAL_STEPS - 1 ? 'Create Tournament' : 'Continue'
          }
          iconPosition="right"
          loading={isTournamentCreating}
          icon={currentStep === TOTAL_STEPS - 1 ? 'check' : 'arrow-right'}
          onPress={
            currentStep === TOTAL_STEPS - 1
              ? handleSubmit(onSubmit)
              : handleNext
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  headerButton: {
    padding: Spacing.xs,
  },
  stepIndicator: {
    flex: 1,
    marginHorizontal: Spacing.lg,
  },
  stepText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral[600],
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
  },
  stepTitle: {
    fontSize: Typography.fontSize['2xl'],
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  stepSubtitle: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
    marginBottom: Spacing.xl,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  typeCard: {
    width: '50%',
    padding: Spacing.xs,
  },
  typeCardContent: {
    backgroundColor: Colors.neutral[0],
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  selectedTypeCard: {
    borderColor: Colors.primary[500],
    backgroundColor: Colors.primary[50],
  },
  typeIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  selectedTypeIcon: {
    backgroundColor: Colors.primary[100],
  },
  typeTitle: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  selectedTypeTitle: {
    color: Colors.primary[700],
  },
  typeDescription: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
    textAlign: 'center',
  },
  selectedBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
  },
  playerStats: {
    flexDirection: 'row',
    padding: Spacing.base,
    marginBottom: Spacing.lg,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: Typography.fontSize['2xl'],
    fontFamily: Typography.fontFamily.bold,
    color: Colors.primary[500],
  },
  statLabel: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.neutral[300],
    marginHorizontal: Spacing.lg,
  },
  settingsCard: {
    marginBottom: Spacing.lg,
  },
  settingsTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
    marginBottom: Spacing.base,
  },
  settingsGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  settingsInput: {
    flex: 1,
    marginBottom: 0,
  },
  summaryCard: {
    backgroundColor: Colors.primary[50],
  },
  summaryTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.neutral[900],
    marginBottom: Spacing.base,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary[100],
  },
  summaryLabel: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.neutral[600],
  },
  summaryValue: {
    fontSize: Typography.fontSize.base,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.neutral[900],
  },
});
