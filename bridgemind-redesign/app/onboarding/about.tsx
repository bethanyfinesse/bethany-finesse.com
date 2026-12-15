// Onboarding 1 / 2: name, home, languages.
import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Progress } from '@/components/bm/Progress';
import { Button, Grid2, H1, Input, Label, MonoCheck, Screen, Spacer, s } from '@/components/bm/ui';
import { type } from '@/src/design/tokens';

export default function About() {
  const [name, setName] = useState('Jia');
  const [langs, setLangs] = useState<Record<string, boolean>>({ Mandarin: true, English: true });
  const toggle = (l: string) => setLangs((v) => ({ ...v, [l]: !v[l] }));

  return (
    <Screen bg="top-blue" scroll>
      <Progress step={1} />
      <View style={{ marginTop: 30 }}><H1>About you.</H1></View>

      <Label style={{ marginTop: 26 }}>name</Label>
      <Input value={name} onChangeText={setName} accessibilityLabel="Name" style={{ marginTop: 6 }} />

      <Label style={{ marginTop: 18 }}>home</Label>
      {/* TODO(Claude Code): open a country picker sheet */}
      <Pressable accessibilityRole="button" accessibilityLabel="Home country, China" style={[s.input, { marginTop: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
        <Text style={{ ...type.body, fontSize: 15 }}>China</Text>
        <Text style={type.body}>▾</Text>
      </Pressable>

      <Label style={{ marginTop: 18 }}>languages</Label>
      <View style={{ marginTop: 4 }}>
        <Grid2>
          {['Mandarin', 'English', 'Cantonese'].map((l) => (
            <MonoCheck key={l} label={l} checked={!!langs[l]} onPress={() => toggle(l)} />
          ))}
          <Pressable accessibilityRole="button" style={{ minHeight: 40, justifyContent: 'center' }}>
            <Text style={type.body}>+ other</Text>
          </Pressable>
        </Grid2>
      </View>

      <Spacer />
      <Text style={[type.tiny, { marginBottom: 12, marginTop: 24 }]}>only used for matching.</Text>
      <View style={s.between}>
        <Link href="/onboarding/focus" style={[type.small, { paddingVertical: 12, textDecorationLine: 'underline' }]}>skip</Link>
        <Button title="next →" href="/onboarding/focus" />
      </View>
    </Screen>
  );
}
