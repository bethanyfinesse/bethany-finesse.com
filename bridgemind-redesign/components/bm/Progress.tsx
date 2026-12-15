// Onboarding header: back link, "1 / 2", two-segment progress bar.
import { Text, View } from 'react-native';

import { color, type } from '@/src/design/tokens';
import { BackLink, s } from './ui';

export function Progress({ step }: { step: 1 | 2 }) {
  return (
    <>
      <View style={s.between}>
        <BackLink />
        <Text style={type.meta}>{step} / 2</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 6, marginTop: 6 }} accessibilityLabel={`step ${step} of 2`}>
        <View style={{ flex: 1, height: 3, backgroundColor: color.ink }} />
        <View style={{ flex: 1, height: 3, backgroundColor: step === 2 ? color.ink : 'rgba(20,20,20,0.2)' }} />
      </View>
    </>
  );
}
