import { Tabs } from 'expo-router';

import { TabBar } from '@/components/bm/TabBar';

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: 'transparent' } }}>
      <Tabs.Screen name="index" options={{ title: 'home' }} />
      <Tabs.Screen name="counselors" options={{ title: 'counselors' }} />
      <Tabs.Screen name="students" options={{ title: 'students' }} />
      <Tabs.Screen name="community" options={{ title: 'community' }} />
    </Tabs>
  );
}
