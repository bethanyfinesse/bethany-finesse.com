// Home: the check-in, then what's next.
import { useState } from 'react';
import { Text, View } from 'react-native';

import { Avatar, Grid2, H1, Header, MonoCheck, Row, RuleAction, Screen, Spacer } from '@/components/bm/ui';
import { counselors, me, moods, students } from '@/src/data/people';
import { font, type } from '@/src/design/tokens';

export default function Home() {
  // TODO(Claude Code): persist the check-in (AsyncStorage is already installed) and log it with a date.
  const [mood, setMood] = useState<string>('homesick');
  const next = counselors[0];
  const online = students.filter((x) => x.status === 'online').slice(0, 3);

  return (
    <Screen bg="mid-blue" withTabBar>
      <Header />
      <Text style={[type.meta, { marginTop: 8 }]}>tue 15 dec · hi, {me.name.toLowerCase()}</Text>
      <Spacer />
      <H1>How are you,{'\n'}really?</H1>
      <View style={{ marginTop: 10 }}>
        <Grid2>
          {moods.map((m) => <MonoCheck key={m} label={m} checked={mood === m} onPress={() => setMood(m)} />)}
        </Grid2>
      </View>
      <View style={{ marginTop: 14 }}>
        <RuleAction title="find support →" href="/counselors/matches" />
      </View>
      <View style={{ height: 28 }} />
      <Row href={`/counselors/${next.id}`}>
        <Text style={{ fontFamily: font.monoBold, fontSize: 14, width: 52 }}>19:00</Text>
        <Avatar source={next.photo} size={30} />
        <Text style={[type.small, { flex: 1 }]}>{next.name}</Text>
        <Text style={type.small}>→</Text>
      </Row>
      <Row href="/students" last>
        <Text style={{ fontFamily: font.monoBold, fontSize: 14, width: 52 }}>now</Text>
        <View style={{ flexDirection: 'row' }}>
          {online.map((p, i) => <Avatar key={p.id} source={p.photo} size={30} style={i ? { marginLeft: -10 } : undefined} />)}
        </View>
        <Text style={[type.small, { flex: 1 }]}>{online.length} online</Text>
        <Text style={type.small}>→</Text>
      </Row>
    </Screen>
  );
}
