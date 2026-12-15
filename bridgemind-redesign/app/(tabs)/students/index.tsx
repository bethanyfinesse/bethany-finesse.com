// Students: search, "like you" vs everyone, rows with what you share.
import { useState } from 'react';
import { Text, View } from 'react-native';

import { Avatar, Chip, H1, Header, Input, Row, Screen } from '@/components/bm/ui';
import { students } from '@/src/data/people';
import { font, type } from '@/src/design/tokens';

export default function Students() {
  const [f, setF] = useState<'like you' | 'everyone'>('like you');
  const [q, setQ] = useState('');
  const rows = students
    .filter((x) => (f === 'like you' ? x.likeYou : true))
    .filter((x) => !q || `${x.name} ${x.why}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <Screen bg="mid-yellow" withTabBar scroll>
      <Header />
      <View style={{ marginTop: 30 }}><H1>Students who’ve{'\n'}been there.</H1></View>
      <Input placeholder="search" value={q} onChangeText={setQ} accessibilityLabel="Search students" style={{ marginTop: 20 }} />
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
        {(['like you', 'everyone'] as const).map((x) => <Chip key={x} title={x} selected={f === x} onPress={() => setF(x)} />)}
      </View>
      <View style={{ marginTop: 14 }}>
        {rows.map((p, i) => (
          <Row key={p.id} href={`/students/${p.id}`} last={i === rows.length - 1}>
            <Avatar source={p.photo} size={44} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: font.monoBold, fontSize: 14 }}>{p.name}</Text>
              <Text style={[type.metaSoft, { marginTop: 2 }]}>{p.why}</Text>
            </View>
            <Text style={type.tiny}>{p.status === 'connected' ? '✓' : p.status}</Text>
          </Row>
        ))}
      </View>
    </Screen>
  );
}
