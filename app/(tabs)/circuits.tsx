import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TrackMini from '../../src/components/TrackMini';
import { Chip, FadeUp, PressableScale, ScreenTitle } from '../../src/components/ui';
import { circuits, NEXT_CIRCUIT_ID } from '../../src/data/circuits';
import { colors, fonts, palette, PaletteKey } from '../../src/theme';

const FILTERS: { id: string; label: string; color: PaletteKey }[] = [
  { id: 'all', label: 'Todos', color: 'red' },
  { id: 'eur', label: 'Europa', color: 'blue' },
  { id: 'ame', label: 'Américas', color: 'papaya' },
  { id: 'asia', label: 'Ásia e Oriente Médio', color: 'teal' },
  { id: 'oce', label: 'Oceania', color: 'green' },
  { id: 'off', label: 'Fora de 2026', color: 'ink' },
];

export default function Circuits() {
  const insets = useSafeAreaInsets();
  const [f, setF] = useState('all');
  const list = circuits.filter((c) => (f === 'all' ? true : f === 'off' ? c.off : c.region === f && !c.off));

  return (
    <ScrollView style={{ backgroundColor: colors.chalk }} contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 140 }}>
      <View style={{ paddingHorizontal: 20 }}><ScreenTitle kicker="Temporada 2026" title="Circuitos" /></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingVertical: 16 }}>
        {FILTERS.map((x) => <Chip key={x.id} label={x.label} color={x.color} active={f === x.id} onPress={() => setF(x.id)} />)}
      </ScrollView>
      <View style={st.grid}>
        {list.map((c, i) => {
          const next = c.id === NEXT_CIRCUIT_ID;
          const fg = next ? colors.paper : colors.ink;
          return (
            <FadeUp key={c.id} delay={i * 40} style={{ width: '48.5%' }}>
              <PressableScale onPress={() => router.push(`/circuit/${c.id}`)} style={[st.card, { backgroundColor: next ? colors.ink : c.off ? '#E6E5E0' : colors.card }]}>
                {next && <Text style={[st.badge, { backgroundColor: palette.teal[0], color: colors.ink }]}>PRÓXIMA</Text>}
                {c.off && <Text style={[st.badge, { backgroundColor: colors.ink, color: colors.paper }]}>FORA DE 2026</Text>}
                <Text style={[st.country, { color: next ? colors.mutedDark : colors.muted }]}>{c.country}</Text>
                <TrackMini d={c.d} length={c.L} color={fg} delay={i * 40} />
                <Text style={[st.name, { color: fg }]}>{c.name}</Text>
                <Text style={[st.meta, { color: next ? colors.mutedDark : colors.muted }]}>{c.len} km · {c.turns} curvas</Text>
              </PressableScale>
            </FadeUp>
          );
        })}
      </View>
      <Text style={st.source}>Dados: f1-circuits.com. Traçados: projeto f1-circuits de Tomislav Bacinger (licença MIT).</Text>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, paddingHorizontal: 16 },
  card: { borderRadius: 22, padding: 12, overflow: 'hidden' },
  badge: { position: 'absolute', top: 10, right: 10, zIndex: 2, fontFamily: fonts.monoBold, fontSize: 9, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 3, overflow: 'hidden' },
  country: { fontFamily: fonts.mono, fontSize: 10 },
  name: { fontFamily: fonts.black, fontSize: 16, lineHeight: 19 },
  meta: { fontFamily: fonts.mono, fontSize: 11, marginTop: 4 },
  source: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 16, color: colors.muted, marginHorizontal: 20, marginTop: 16 },
});
