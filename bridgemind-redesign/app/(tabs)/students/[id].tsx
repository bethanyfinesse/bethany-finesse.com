// Student profile: what you share, say hello (with undo), report.
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Avatar, BackLink, Button, Screen, Spacer, s } from '@/components/bm/ui';
import { students } from '@/src/data/people';
import { color, font, radius, type } from '@/src/design/tokens';

export default function StudentProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = students.find((x) => x.id === id) ?? students[0];
  const [sent, setSent] = useState(false);

  return (
    <Screen bg="top-yellow" withTabBar scroll>
      <View style={s.between}>
        <BackLink label="students" />
        {/* TODO(Claude Code): report / block flow */}
        <Pressable style={{ paddingVertical: 10 }}><Text style={[type.metaSoft, { textDecorationLine: 'underline' }]}>report</Text></Pressable>
      </View>
      <Avatar source={p.photo} size={96} label={p.name} style={{ marginTop: 22 }} />
      <Text accessibilityRole="header" style={[type.name, { marginTop: 16 }]}>{p.name}</Text>
      <Text style={[type.small, { marginTop: 8 }]}>{p.field}</Text>
      <View style={{ marginTop: 18 }}>
        {p.shared.map((r) => <Text key={r} style={[type.small, { lineHeight: 25 }]}>[x] {r}</Text>)}
      </View>
      <Text style={{ fontFamily: font.monoItalic, fontSize: 14, lineHeight: 21, color: color.ink, marginTop: 18 }}>“{p.quote}”</Text>

      <Spacer />
      <View style={{ height: 20 }} />
      {/* TODO(Claude Code): send the connection request */}
      {!sent ? (
        <Button title="say hello" onPress={() => setSent(true)} full />
      ) : (
        <View style={[s.between, { height: 50, borderWidth: 1.5, borderColor: color.ink, borderRadius: radius.pill, paddingLeft: 18, paddingRight: 8 }]}>
          <Text style={{ fontFamily: font.monoBold, fontSize: 14 }}>✓ hello sent</Text>
          <Pressable onPress={() => setSent(false)} style={{ padding: 10 }}><Text style={[type.meta, { textDecorationLine: 'underline' }]}>undo</Text></Pressable>
        </View>
      )}
      <Text style={[type.tiny, { textAlign: 'center', marginTop: 8 }]}>shares your first name and home</Text>
    </Screen>
  );
}
