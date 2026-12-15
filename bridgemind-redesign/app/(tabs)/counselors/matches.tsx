// Counselor matches with format filter and an empty state.
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Avatar, BackLink, Chip, H1, HelpNow, Row, Screen, s } from '@/components/bm/ui';
import { counselors } from '@/src/data/people';
import { font, type } from '@/src/design/tokens';

const FILTERS = ['all', 'video', 'chat', 'in person'] as const;

export default function Matches() {
  const [f, setF] = useState<(typeof FILTERS)[number]>('all');
  const rows = f === 'all' ? counselors : counselors.filter((c) => c.formats.includes(f));

  return (
    <Screen bg="top-green" withTabBar scroll>
      <View style={s.between}><BackLink href="/counselors" label="back" /><HelpNow /></View>
      <View style={{ marginTop: 22 }}><H1>{rows.length} {rows.length === 1 ? 'match' : 'matches'}.</H1></View>
      <View style={{ flexDirection: 'row', gap: 6, marginTop: 14 }}>
        {FILTERS.map((x) => <Chip key={x} title={x} selected={f === x} onPress={() => setF(x)} />)}
      </View>
      <View style={{ marginTop: 14 }}>
        {rows.map((c, i) => (
          <Row key={c.id} href={`/counselors/${c.id}`} last={i === rows.length - 1}>
            <Avatar source={c.photo} size={44} />
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontFamily: font.monoBold, fontSize: 15 }}>{c.name}</Text>
                <Text style={{ fontFamily: font.monoBold, fontSize: 12 }}>{c.next}</Text>
              </View>
              <Text style={[type.metaSoft, { marginTop: 3 }]}>{c.why}</Text>
            </View>
          </Row>
        ))}
        {rows.length === 0 && (
          <View style={{ flexDirection: 'row', marginTop: 12 }}>
            <Text style={type.small}>None this week. </Text>
            <Pressable onPress={() => setF('all')}><Text style={[type.small, { textDecorationLine: 'underline' }]}>show all</Text></Pressable>
          </View>
        )}
      </View>
    </Screen>
  );
}
