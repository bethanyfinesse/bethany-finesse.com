// Help now: reachable from every screen. Crisis lines first, no tab bar.
import { Linking, Pressable, Text, View } from 'react-native';

import { BackLink, H1, Row, Screen, s } from '@/components/bm/ui';
import { color, font, type } from '@/src/design/tokens';

// TODO(Claude Code): replace with the school's real 24/7 counseling line.
const CAMPUS_LINE = '[YOUR NUMBER]';

function Line({ title, detail, url, filled }: { title: string; detail: string; url: string; filled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${title}, ${detail}`} onPress={() => Linking.openURL(url)}
      style={[s.btn, { justifyContent: 'space-between', marginTop: 10 }, !filled && { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: color.ink, paddingHorizontal: 16 }]}>
      <Text style={{ fontFamily: font.monoBold, fontSize: filled ? 14 : 13, color: filled ? color.onInk : color.ink }}>{title}</Text>
      <Text style={{ fontFamily: filled ? font.monoBold : font.mono, fontSize: 13, color: filled ? color.onInk : color.ink }}>{detail}</Text>
    </Pressable>
  );
}

export default function Help() {
  return (
    <Screen bg="top-green">
      <View style={{ alignSelf: 'flex-start' }}><BackLink /></View>
      <View style={{ marginTop: 26 }}><H1>You’re not alone.</H1></View>
      <Text style={[type.small, { marginTop: 8 }]}>free · confidential · 24/7</Text>

      <View style={{ marginTop: 16 }}>
        <Line title="call 988" detail="→" url="tel:988" filled />
        <Line title="text 988" detail="→" url="sms:988" />
        <Line title="campus line" detail={CAMPUS_LINE} url="tel:" />
        <Line title="emergency" detail="911" url="tel:911" />
      </View>

      <View style={{ marginTop: 26 }}>
        <Pressable onPress={() => Linking.openURL('https://findahelpline.com')} style={[s.row]}>
          <Text style={[type.small, { flex: 1 }]}>outside the US</Text><Text style={type.small}>↗</Text>
        </Pressable>
        {/* TODO(Claude Code): build the 2-minute grounding exercise screen */}
        <Row last><Text style={[type.small, { flex: 1 }]}>breathe for 2 minutes</Text><Text style={type.small}>→</Text></Row>
      </View>
    </Screen>
  );
}
