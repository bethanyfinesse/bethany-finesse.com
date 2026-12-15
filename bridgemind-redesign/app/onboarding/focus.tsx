// Onboarding 2 / 2: what brings you here, how you like to talk, counselor preference.
import { Link } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Progress } from '@/components/bm/Progress';
import { Button, Chip, Grid2, H1, Label, MonoCheck, Screen, Spacer, s } from '@/components/bm/ui';
import { type } from '@/src/design/tokens';

const FOCUS = ['homesick', 'culture shift', 'study stress', 'anxiety', 'lonely', 'family', 'low mood', 'not sure'];

export default function Focus() {
  const [focus, setFocus] = useState<Record<string, boolean>>({ homesick: true, 'culture shift': true });
  const [modes, setModes] = useState<Record<string, boolean>>({ video: true, chat: true });
  const [pref, setPref] = useState<'any' | 'woman' | 'man'>('any');

  return (
    <Screen bg="right-blue" scroll>
      <Progress step={2} />
      <View style={{ marginTop: 30 }}><H1>What brings{'\n'}you here?</H1></View>

      <View style={{ marginTop: 14 }}>
        <Grid2>
          {FOCUS.map((f) => (
            <MonoCheck key={f} label={f} checked={!!focus[f]} onPress={() => setFocus((v) => ({ ...v, [f]: !v[f] }))} />
          ))}
        </Grid2>
      </View>

      <Label style={{ marginTop: 20 }}>talk by</Label>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
        {['video', 'chat', 'in person'].map((m) => (
          <Chip key={m} title={m} selected={!!modes[m]} onPress={() => setModes((v) => ({ ...v, [m]: !v[m] }))} />
        ))}
      </View>

      <Label style={{ marginTop: 18 }}>counselor</Label>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
        {(['any', 'woman', 'man'] as const).map((g) => (
          <Chip key={g} title={g} selected={pref === g} onPress={() => setPref(g)} />
        ))}
      </View>

      <Spacer />
      <View style={[s.between, { marginTop: 24 }]}>
        <Link href="/(tabs)" replace style={[type.small, { paddingVertical: 12, textDecorationLine: 'underline' }]}>skip</Link>
        <Button title="done →" href="/(tabs)" />
      </View>
    </Screen>
  );
}
