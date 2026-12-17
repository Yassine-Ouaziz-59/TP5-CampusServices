import { Tabs } from 'expo-router';

// هادو هما التبويبات الثلاثة اللي كيظهروا تحت الشاشة
export default function OngletsLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#003796',
      headerStyle: { backgroundColor: '#003796' },
      headerTintColor: '#ffffff',
    }}>
      <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
      <Tabs.Screen name="services" options={{ title: 'Services' }} />
      <Tabs.Screen name="infos" options={{ title: 'Infos' }} />
    </Tabs>
  );
}
