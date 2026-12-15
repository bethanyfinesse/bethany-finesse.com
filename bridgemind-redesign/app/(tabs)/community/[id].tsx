// A post and its replies. "me too" toggles. Replies are anonymous.
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, View } from 'react-native';

import { BackLink, Button, Ghost, H1, Input, Label, Row, Screen, Spacer, s } from '@/components/bm/ui';
import { posts, replies } from '@/src/data/people';
import { type } from '@/src/design/tokens';

export default function Thread() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = posts.find((x) => x.id === id) ?? posts[0];
  const list = replies[p.id] ?? [];
  const [meToo, setMeToo] = useState(false);
  const [reply, setReply] = useState('');

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen bg="mid-lilac" withTabBar scroll>
        <View style={s.between}>
          <BackLink label="community" />
          <Pressable style={{ paddingVertical: 10 }}><Text style={[type.metaSoft, { textDecorationLine: 'underline' }]}>report</Text></Pressable>
        </View>
        <Label style={{ marginTop: 22 }}>{p.topic} · {p.region}</Label>
        <View style={{ marginTop: 6 }}><H1 small>{p.title}</H1></View>
        <Text style={[type.body, { marginTop: 12, lineHeight: 22 }]}>{p.body}</Text>
        <View style={{ flexDirection: 'row', marginTop: 14 }}>
          <Ghost title={`${meToo ? '✓ ' : ''}me too · ${p.meToo + (meToo ? 1 : 0)}`} selected={meToo} onPress={() => setMeToo((v) => !v)} />
        </View>
        <View style={{ marginTop: 22 }}>
          {list.map((r, i) => (
            <Row key={i} last={i === list.length - 1} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <Text style={type.small}>{r.body}</Text>
              <Text style={type.tiny}>{r.region}</Text>
            </Row>
          ))}
        </View>
        <Spacer />
        {/* TODO(Claude Code): post the reply anonymously */}
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 20 }}>
          <Input placeholder="reply kindly" value={reply} onChangeText={setReply} accessibilityLabel="Reply anonymously" style={{ flex: 1 }} />
          <Button title="send" onPress={() => setReply('')} style={{ height: 48, paddingHorizontal: 16 }} />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}
