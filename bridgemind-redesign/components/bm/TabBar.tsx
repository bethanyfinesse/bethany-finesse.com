// Text-only tab bar: a thin black rule with four lowercase mono labels.
// The current tab is bold with a small black square. It floats over the screen's background.
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { color, font, space } from '@/src/design/tokens';
import { TAB_BAR_HEIGHT } from './ui';

const LABELS: Record<string, string> = { index: 'home', counselors: 'counselors', students: 'students', community: 'community' };

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View accessibilityRole="tablist" style={{
      position: 'absolute', left: space.screenX, right: space.screenX, bottom: insets.bottom + space.screenBottom,
      height: TAB_BAR_HEIGHT, borderTopWidth: 1, borderTopColor: color.ink, flexDirection: 'row', justifyContent: 'space-between',
    }}>
      {state.routes.map((route, i) => {
        const focused = state.index === i;
        const label = LABELS[route.name] ?? route.name;
        return (
          <Pressable key={route.key} accessibilityRole="tab" accessibilityState={{ selected: focused }}
            onPress={() => {
              const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!focused && !e.defaultPrevented) navigation.navigate(route.name, route.params);
              // tapping the current tab again returns to the top of that tab's stack
              if (focused && !e.defaultPrevented && route.name !== 'index') navigation.navigate(route.name, { screen: 'index' });
            }}
            style={{ height: 48, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ width: 7, height: 7, backgroundColor: focused ? color.ink : 'transparent' }} />
            <Text style={{ fontFamily: focused ? font.monoBold : font.mono, fontSize: 12, color: focused ? color.ink : color.inkSoft }}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
