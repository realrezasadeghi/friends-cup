import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Tournaments' }} />
      <Tabs.Screen name="players" options={{ title: 'Players' }} />
    </Tabs>
  );
}
