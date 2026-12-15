// Write anonymously (modal, no tab bar).
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { Button, Chip, Input, MonoCheck, Screen, Spacer, s } from '@/components/bm/ui';
import { me, topics, type Topic } from '@/src/data/people';
import { color, font, type } from '@/src/design/tokens';

export default function Write() {
  const [topic, setTopic] = useState<Topic>('homesick');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [showRegion, setShowRegion] = useState(true);
  const as = showRegion ? `someone from ${me.region}` : 'someone';

  return (
    <Screen bg="top-lilac">
      <View style={s.between}>
        <Link href=".." style={[type.small, { paddingVertical: 10, textDecorationLine: 'underline' }]}>cancel</Link>
        {/* TODO(Claude Code): save the post (title, body, topic, region or not), then open it */}
        <Button title="post" onPress={() => router.back()} style={{ height: 44 }} />
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 22 }}>
        {topics.map((t) => <Chip key={t} title={t} height={40} selected={topic === t} onPress={() => setTopic(t)} />)}
      </View>

      <Input underline placeholder="title" value={title} onChangeText={setTitle} accessibilityLabel="Title" style={{ marginTop: 16 }} />
      <TextInput multiline placeholder="what's on your mind?" placeholderTextColor={color.inkSoft} value={body} onChangeText={setBody}
        accessibilityLabel="Your post" style={{ marginTop: 14, minHeight: 150, textAlignVertical: 'top', fontFamily: font.mono, fontSize: 15, lineHeight: 24, color: color.ink }} />

      <Spacer />
      <MonoCheck label="show my region" checked={showRegion} onPress={() => setShowRegion((v) => !v)} size={13} />
      <Text style={type.meta}>posting as <Text style={{ fontFamily: font.monoBold }}>{as}</Text></Text>
      <Link href="/help" style={[type.meta, { marginTop: 14, paddingTop: 10, borderTopWidth: 1, borderTopColor: color.ink }]}>in danger? get help now →</Link>
    </Screen>
  );
}
