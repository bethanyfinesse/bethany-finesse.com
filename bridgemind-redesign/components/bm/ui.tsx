// BridgeMind J UI kit. Every screen is built only from these pieces.
import { router, type Href } from 'expo-router';
import React from 'react';
import {
  Image, ImageBackground, type ImageSourcePropType, Pressable, ScrollView, StyleSheet, Text, TextInput,
  type TextInputProps, type TextStyle, View, type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { backgrounds, type BackgroundName } from '@/src/design/backgrounds';
import { color, font, radius, space, type } from '@/src/design/tokens';

export const TAB_BAR_HEIGHT = 50; // keep in sync with components/bm/TabBar.tsx

/** Full-screen shell: baked background, safe area, 22dp side padding, optional room for the tab bar. */
export function Screen({ bg, children, withTabBar = false, scroll = false, padTop = space.screenTop }: {
  bg: BackgroundName; children: React.ReactNode; withTabBar?: boolean; scroll?: boolean; padTop?: number;
}) {
  const insets = useSafeAreaInsets();
  const pad: ViewStyle = {
    paddingTop: insets.top + padTop,
    paddingHorizontal: space.screenX,
    paddingBottom: (withTabBar ? TAB_BAR_HEIGHT + 6 : 0) + insets.bottom + space.screenBottom,
  };
  return (
    <ImageBackground source={backgrounds[bg]} resizeMode="cover" style={s.fill} imageStyle={{ width: '100%', height: '100%' }}>
      {scroll ? (
        <ScrollView contentContainerStyle={[{ flexGrow: 1 }, pad]} showsVerticalScrollIndicator={false}>{children}</ScrollView>
      ) : (
        <View style={[s.fill, pad]}>{children}</View>
      )}
    </ImageBackground>
  );
}

export const Spacer = ({ h }: { h?: number }) => (h ? <View style={{ height: h }} /> : <View style={{ flexGrow: 1 }} />);

/** Bridge mark: circle with an arch and a deck. */
export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color.ink} strokeWidth={1.8} strokeLinecap="round">
      <Circle cx={12} cy={12} r={10.5} />
      <Path d="M5.5 15.5a6.5 6.5 0 0 1 13 0" />
      <Path d="M3.5 15.5h17" />
      <Path d="M9 15.5v-2.6M15 15.5v-2.6" />
    </Svg>
  );
}

export function Logo() {
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="BridgeMind" style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <LogoMark />
      <Text style={type.wordmark}>bridgemind</Text>
    </View>
  );
}

/** Outline pill that opens the Help screen. On every main screen, top right. */
export function HelpNow() {
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push('/help')} style={s.help} hitSlop={6}>
      <Text style={{ fontFamily: font.monoBold, fontSize: 12, color: color.ink }}>help now</Text>
    </Pressable>
  );
}

/** Logo left, help-now right. */
export function Header() {
  return (
    <View style={s.between}>
      <Logo />
      <HelpNow />
    </View>
  );
}

export function BackLink({ href, label = 'back' }: { href?: Href; label?: string }) {
  const go = () => (href ? router.navigate(href) : router.canGoBack() ? router.back() : router.navigate('/'));
  return (
    <Pressable accessibilityRole="link" onPress={go} style={{ paddingVertical: 10 }}>
      <Text style={type.small}>← {label}</Text>
    </Pressable>
  );
}

export const H1 = ({ children, small }: { children: React.ReactNode; small?: boolean }) => (
  <Text accessibilityRole="header" style={small ? type.h1Small : type.h1}>{children}</Text>
);

export const Label = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => (
  <Text style={[type.label, style]}>{children}</Text>
);

/** Black filled pill (the one main action on a screen). */
export function Button({ title, onPress, href, full, style }: {
  title: string; onPress?: () => void; href?: Href; full?: boolean; style?: ViewStyle;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={href ? () => router.push(href) : onPress}
      style={({ pressed }) => [s.btn, full && { alignSelf: 'stretch' }, pressed && { opacity: 0.8 }, style]}>
      <Text style={type.button}>{title}</Text>
    </Pressable>
  );
}

/** Outline pill for secondary actions and toggles. */
export function Ghost({ title, onPress, href, selected, style }: {
  title: string; onPress?: () => void; href?: Href; selected?: boolean; style?: ViewStyle;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={href ? () => router.push(href) : onPress}
      style={[s.ghost, selected && { backgroundColor: color.ink }, style]}>
      <Text style={{ fontFamily: font.monoBold, fontSize: 13, color: selected ? color.onInk : color.ink }}>{title}</Text>
    </Pressable>
  );
}

/** Filter / single-choice chip. Selected = filled black. */
export function Chip({ title, selected, onPress, height = 44 }: { title: string; selected?: boolean; onPress?: () => void; height?: number }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress}
      style={[s.chip, { height }, selected && { backgroundColor: color.ink }]}>
      <Text style={{ fontFamily: font.mono, fontSize: 13, color: selected ? color.onInk : color.ink }}>{title}</Text>
    </Pressable>
  );
}

/** Typewriter checkbox: "[x] label" bold when on, "[ ] label" when off. */
export function MonoCheck({ label, checked, onPress, size = 14 }: { label: string; checked: boolean; onPress: () => void; size?: number }) {
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked }} onPress={onPress} style={{ minHeight: 40, justifyContent: 'center' }}>
      <Text style={{ fontFamily: checked ? font.monoBold : font.mono, fontSize: size, color: color.ink }}>
        {checked ? '[x]' : '[ ]'} {label}
      </Text>
    </Pressable>
  );
}

/** Two-column grid used for mono checklists. */
export function Grid2({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 10 }}>
      {React.Children.map(children, (c) => <View style={{ width: '47%' }}>{c}</View>)}
    </View>
  );
}

/** List row with a thin top line. Pass last to also draw the bottom line. */
export function Row({ children, href, last, style }: { children: React.ReactNode; href?: Href; last?: boolean; style?: ViewStyle }) {
  return (
    <Pressable accessibilityRole={href ? 'link' : undefined} onPress={href ? () => router.push(href) : undefined}
      style={[s.row, last && s.rowLast, style]}>{children}</Pressable>
  );
}

/** Thin black rule with an action on the right (the FORRA-style "line → action"). */
export function RuleAction({ title, href, onPress, button }: { title: string; href?: Href; onPress?: () => void; button?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: color.ink }} />
      {button ? <Button title={title} href={href} onPress={onPress} /> : (
        <Pressable accessibilityRole="link" onPress={href ? () => router.push(href) : onPress} style={{ paddingVertical: 10 }}>
          <Text style={type.rowTitle}>{title}</Text>
        </Pressable>
      )}
    </View>
  );
}

export function Avatar({ source, size = 44, label, style }: { source: ImageSourcePropType; size?: number; label?: string; style?: ViewStyle }) {
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, borderWidth: 1.5, borderColor: color.ink, overflow: 'hidden' }, style]}>
      <Image source={source} accessibilityLabel={label} accessibilityIgnoresInvertColors style={{ width: '100%', height: '100%' }} />
    </View>
  );
}

export function Input(props: TextInputProps & { underline?: boolean }) {
  const { underline, style, ...rest } = props;
  return (
    <TextInput placeholderTextColor={color.inkSoft} {...rest}
      style={[underline ? s.inputUnderline : s.input, style]} />
  );
}

/** Outlined card used for "next session" and confirmations. */
export const Card = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => (
  <View style={[s.card, style]}>{children}</View>
);

export const s = StyleSheet.create({
  fill: { flex: 1 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  help: { paddingVertical: 10, paddingHorizontal: 12, borderWidth: 1.5, borderColor: color.ink, borderRadius: 20 },
  btn: { height: 50, paddingHorizontal: 22, borderRadius: radius.pill, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  ghost: { height: 44, paddingHorizontal: 16, borderRadius: radius.chip, borderWidth: 1.5, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' },
  chip: { paddingHorizontal: 14, borderRadius: radius.chip, borderWidth: 1.5, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderTopWidth: 1, borderTopColor: color.line },
  rowLast: { borderBottomWidth: 1, borderBottomColor: color.line },
  input: { height: 48, borderWidth: 1.5, borderColor: color.ink, borderRadius: radius.input, backgroundColor: color.glass, paddingHorizontal: 14, fontFamily: font.mono, fontSize: 15, color: color.ink },
  inputUnderline: { borderBottomWidth: 1.5, borderBottomColor: color.ink, paddingVertical: 6, fontFamily: font.mono, fontSize: 22, color: color.ink },
  card: { borderWidth: 1.5, borderColor: color.ink, borderRadius: radius.card, paddingVertical: 14, paddingHorizontal: 16, backgroundColor: color.glassSoft },
});
