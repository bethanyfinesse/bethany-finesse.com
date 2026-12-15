// Community feed: anonymous posts, one scrollable row of topics.
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Button, Chip, H1, Header, Row, Screen, s } from '@/components/bm/ui';
import { posts, topics, type Topic } from '@/src/data/people';
import { font, space, type } from '@/src/design/tokens';

export default function Community() {
  const [t, setT] = useState<'all' | Topic>('all');
  const rows = t === 'all' ? posts : posts.filter((p) => p.topic === t);

  return (
    <Screen bg="right-lilac" withTabBar scroll>
      <Header />
      <View style={{ marginTop: 30 }}><H1>Said softly.</H1></View>
      <View style={[s.between, { marginTop: 16 }]}>
        <Text style={type.meta}>anonymous, always</Text>
        <Button title="write ✎" href="/write" style={{ height: 44 }} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginTop: 16, marginHorizontal: -space.screenX }}
        contentContainerStyle={{ gap: 6, paddingHorizontal: space.screenX }}>
        {(['all', ...topics] as const).map((x) => <Chip key={x} title={x} selected={t === x} onPress={() => setT(x)} />)}
      </ScrollView>
      <View style={{ marginTop: 10 }}>
        {rows.map((p, i) => (
          <Row key={p.id} href={`/community/${p.id}`} last={i === rows.length - 1} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <Text style={{ fontFamily: font.monoBold, fontSize: 14 }}>{p.title}</Text>
            <Text style={type.tiny}>{p.topic} · {p.replies ? `${p.replies} ${p.replies === 1 ? 'reply' : 'replies'}` : 'new'}</Text>
          </Row>
        ))}
      </View>
    </Screen>
  );
}
