// Counselor profile + booking (with undo).
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Avatar, BackLink, Button, Ghost, Label, Screen, Spacer, s } from '@/components/bm/ui';
import { counselors } from '@/src/data/people';
import { color, font, radius, type } from '@/src/design/tokens';

export default function CounselorProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = counselors.find((x) => x.id === id) ?? counselors[0];
  const [slot, setSlot] = useState(0);
  const [booked, setBooked] = useState(false);
  const [saved, setSaved] = useState(false);
  const when = `${c.slots[slot].day} ${c.slots[slot].time}`;

  return (
    <Screen bg="right-green" withTabBar scroll>
      <View style={s.between}>
        <BackLink label="matches" />
        <Ghost title={saved ? '♥ saved' : '♡ save'} selected={false} onPress={() => setSaved((v) => !v)} style={{ height: 40 }} />
      </View>
      <Avatar source={c.photo} size={96} label={c.name} style={{ marginTop: 22 }} />
      <Text accessibilityRole="header" style={[type.name, { marginTop: 16 }]}>{c.name}</Text>
      <Text style={[type.small, { marginTop: 8 }]}>{c.specialty}</Text>
      <View style={{ marginTop: 18 }}>
        {c.reasons.map((r) => <Text key={r} style={[type.small, { lineHeight: 25 }]}>[x] {r}</Text>)}
      </View>

      <Spacer />
      <Label style={{ marginTop: 20 }}>{c.formats[0]} · 50 min · free</Label>
      <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
        {c.slots.map((x, i) => {
          const on = i === slot;
          return (
            <Pressable key={i} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => { setSlot(i); setBooked(false); }}
              style={{ flex: 1, height: 54, borderRadius: radius.slot, borderWidth: 1.5, borderColor: color.ink, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : color.glassSoft }}>
              <Text style={{ fontFamily: font.monoBold, fontSize: 12, lineHeight: 16, color: on ? color.onInk : color.ink, textAlign: 'center' }}>{x.day}{'\n'}{x.time}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ height: 14 }} />
      {/* TODO(Claude Code): call the booking API; add to calendar; schedule a reminder 1 h before */}
      {!booked ? (
        <>
          <Button title={`book ${when}`} onPress={() => setBooked(true)} full />
          <Text style={[type.tiny, { textAlign: 'center', marginTop: 8 }]}>cancel up to 2 h before</Text>
        </>
      ) : (
        <>
          <View style={[s.between, { height: 50, borderWidth: 1.5, borderColor: color.ink, borderRadius: radius.pill, paddingLeft: 18, paddingRight: 8 }]}>
            <Text style={{ fontFamily: font.monoBold, fontSize: 14 }}>✓ booked {when}</Text>
            <Pressable onPress={() => setBooked(false)} style={{ padding: 10 }}><Text style={[type.meta, { textDecorationLine: 'underline' }]}>cancel</Text></Pressable>
          </View>
          <Text style={[type.tiny, { textAlign: 'center', marginTop: 8 }]}>reminder 1 h before</Text>
        </>
      )}
    </Screen>
  );
}
