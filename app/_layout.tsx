import { database, setupDI } from '@/src/shared/infrastructure';
import { DIProvider } from '@/src/shared/presentation/contexts';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaView } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

SplashScreen.preventAutoHideAsync();

SplashScreen.setOptions({
  fade: true,
  duration: 1000,
});

const container = setupDI(database);

const queryClient = new QueryClient({});

export default function RootLayout() {
  const [isLoadedFonts] = useFonts({
    InterBold: require('../assets/fonts/Inter-Bold.ttf'),
    InterMedium: require('../assets/fonts/Inter-Medium.ttf'),
    InterRegular: require('../assets/fonts/Inter-Regular.ttf'),
  });

  useEffect(() => {
    if (isLoadedFonts) {
      SplashScreen.hide();
    }
  }, [isLoadedFonts]);

  return (
    <GestureHandlerRootView>
      <SafeAreaView style={{ flex: 1 }}>
        <DIProvider container={container}>
          <QueryClientProvider client={queryClient}>
            <Stack
              initialRouteName="onboarding"
              screenOptions={{ headerShown: false }}
            >
              <Stack.Screen name="onboarding" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="tournament/create" />
              <Stack.Screen name="player/create" />
              <Stack.Screen name="+not-found" />
            </Stack>
          </QueryClientProvider>
        </DIProvider>
        <StatusBar style="auto" />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
