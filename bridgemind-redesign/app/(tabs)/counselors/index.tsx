// Counselors hub: next session, matches, browse, saved.
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Avatar, H1, Header, Label, Row, RuleAction, Screen, Spacer } from '@/components/bm/ui';
import { counselors } from '@/src/data/people';
import { color, font, radius, type } from '@/src/design/tokens';

export default function Counselors() {
  const next = counselors[0];
  return (
    <Screen bg="right-green" withTabBar>
      <Header />
      <View style={{ marginTop: 30 }}><H1>Counselors{'\n'}who get it.</H1></View>

      <Pressable accessibilityRole="link" onPress={() => router.push(`/counselors/${next.id}`)} style={{ marginTop: 26, borderWidth: 1.5, borderColor: color.ink, borderRadius: radius.card, paddingVertical: 14, paddingHorizontal: 16, backgroundColor: color.glassSoft }}>
          <Label>next session</Label>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 }}>
            <Avatar source={next.photo} size={48} label={next.name} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: font.monoBold, fontSize: 16, color: color.ink }}>{next.name}</Text>
              <Text style={[type.meta, { marginTop: 2 }]}>tonight · video</Text>
            </View>
            <Text style={{ fontFamily: font.monoBold, fontSize: 16, color: color.ink }}>19:00</Text>
          </View>
      </Pressable>

      <Spacer />
      <RuleAction title={`${counselors.length} matches →`} href="/counselors/matches" button />
      <View style={{ marginTop: 18 }}>
        <Row href="/counselors/matches"><Text style={[type.body, { flex: 1 }]}>browse all</Text><Text style={type.meta}>12</Text></Row>
        {/* TODO(Claude Code): saved list + "how it works" (cost, privacy, what a session is like) */}
        <Row><Text style={[type.body, { flex: 1 }]}>saved</Text><Text style={type.meta}>2</Text></Row>
        <Row last><Text style={[type.body, { flex: 1 }]}>how it works</Text><Text style={type.small}>→</Text></Row>
      </View>
    </Screen>
  );
}
