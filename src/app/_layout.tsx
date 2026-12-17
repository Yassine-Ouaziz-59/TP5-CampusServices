import { Stack } from 'expo-router';

// هاد ال Stack كيدير التنقل العام بين التبويبات وصفحة التفاصيل
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerTintColor: '#003796' }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="services/[id]" options={{ title: 'Détail du service' }} />
    </Stack>
  );
}
