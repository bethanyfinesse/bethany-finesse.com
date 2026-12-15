// Welcome: logo, one line, get started.
import { Text, View } from 'react-native';

import { Link } from 'expo-router';

import { LogoMark, RuleAction, Screen, Spacer } from '@/components/bm/ui';
import { color, font, type } from '@/src/design/tokens';

export default function Welcome() {
  return (
    <Screen bg="low-blue" padTop={28}>
      <LogoMark size={56} />
      <Text style={{ fontFamily: font.display, fontSize: 48, lineHeight: 43, letterSpacing: -1.44, color: color.ink, marginTop: 16 }}>
        bridge{'\n'}mind
      </Text>
      <Spacer />
      <Text accessibilityRole="header" style={type.h1}>Support that speaks{'\n'}your language.</Text>
      <View style={{ marginTop: 24 }}>
        <RuleAction title="get started →" href="/onboarding/about" button />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
        <Link href="/help" style={[type.small, { paddingVertical: 12, textDecorationLine: 'underline' }]}>help now</Link>
        <Link href="/(tabs)" style={[type.small, { paddingVertical: 12, textDecorationLine: 'underline' }]}>log in</Link>
      </View>
    </Screen>
  );
}
