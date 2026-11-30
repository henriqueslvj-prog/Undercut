import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import Track3D from '../../src/components/Track3D';
import { FadeUp, PressableScale, s } from '../../src/components/ui';
import { getCircuit, NEXT_CIRCUIT_ID } from '../../src/data/circuits';
import { colors, fonts, palette } from '../../src/theme';

const ACCENT = palette.teal[0];

export default function CircuitScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = getCircuit(String(id));
  const insets = useSafeAreaInsets();
  if (!c) return <View style={{ flex: 1, backgroundColor: colors.night }} />;
  const next = c.id === NEXT_CIRCUIT_ID;

  const stats: [string, string][] = [
    ['Extensão', `${c.len} km`], ['Curvas', String(c.turns)], ['Voltas', String(c.laps)],
    ['Distância', `${c.dist} km`], ['1º GP', String(c.first)], ['Desnível', c.elev == null ? '—' : `${c.elev} m`],
  ];
  const records: [string, string, string][] = [
    ['VOLTA MAIS RÁPIDA EM CORRIDA', c.lap[0], c.lap[1]],
    ['RECORDE DE POLE', c.pole[0], c.pole[1]],
    ['MAIOR VENCEDOR', `${c.win[1]} ${c.win[1] > 1 ? 'vitórias' : 'vitória'}`, c.win[0]],
  ];

  return (
    <ScrollView style={{ backgroundColor: colors.night }} contentContainerStyle={{ paddingTop: insets.top + 10, paddingBottom: 60 }}>
      <View style={st.top}>
        <PressableScale onPress={() => router.back()} accessibilityLabel="Voltar" style={st.back}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#F6F5F0" strokeWidth={2}><Path d="M15 5l-7 7 7 7" /></Svg>
        </PressableScale>
        <Text style={[s.mono, { fontSize: 11, letterSpacing: 1, color: next ? ACCENT : colors.muted }]}>
          {next ? 'PRÓXIMA CORRIDA · 06 DEZ' : c.off ? 'FORA DO CALENDÁRIO 2026' : 'REALIZADO EM 2026'}
        </Text>
      </View>
      <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
        <Text style={[s.mono, { fontSize: 11, letterSpacing: 1, color: ACCENT }]}>{c.gp.toUpperCase()} · {c.country.toUpperCase()}</Text>
        <Text style={st.h1}>{c.name.toUpperCase()}</Text>
        <Text style={st.full}>{c.full}</Text>
      </View>

      <Track3D d={c.d} length={c.L} accent={ACCENT} />

      <View style={st.grid}>
        {stats.map(([k, v], i) => (
          <FadeUp key={k} delay={300 + i * 60} style={st.stat}>
            <Text style={st.statK}>{k}</Text>
            <Text style={st.statV}>{v}</Text>
          </FadeUp>
        ))}
      </View>

      <Text style={st.section}>Recordes</Text>
      <View style={{ paddingHorizontal: 16, gap: 6 }}>
        {records.map(([k, v, who], i) => (
          <FadeUp key={k} delay={500 + i * 80} style={st.record}>
            <View style={{ flex: 1 }}>
              <Text style={[s.mono, { fontSize: 10, letterSpacing: 1, color: colors.mutedDark }]}>{k}</Text>
              <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.paper, marginTop: 4 }}>{who}</Text>
            </View>
            <Text style={[s.mono, { fontSize: 17, color: ACCENT }]}>{v}</Text>
          </FadeUp>
        ))}
      </View>

      <Text style={st.section}>Sobre a pista</Text>
      <Text style={[s.mono, { fontSize: 11, color: colors.mutedDark, paddingHorizontal: 20 }]}>{c.type}</Text>
      <Text style={st.hist}>{c.hist}</Text>
      <View style={st.facts}>
        {c.facts.map((f) => <Text key={f} style={st.fact}>{f}</Text>)}
      </View>

      {next && (
        <PressableScale onPress={() => router.navigate('/(tabs)/race')} style={st.cta}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>Ver horários e clima do GP →</Text>
        </PressableScale>
      )}
      <Text style={st.source}>Dados: {c.src}. Traçado: f1-circuits (Tomislav Bacinger, licença MIT).</Text>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 },
  back: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.darkLine, alignItems: 'center', justifyContent: 'center' },
  h1: { fontFamily: fonts.display, fontSize: 44, lineHeight: 46, color: colors.paper, marginTop: 6 },
  full: { fontFamily: fonts.body, fontSize: 13, color: colors.mutedDark, marginTop: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 16, marginTop: 6 },
  stat: { width: '32%', flexGrow: 1, backgroundColor: colors.darkCard, borderRadius: 16, padding: 12 },
  statK: { fontFamily: fonts.body, fontSize: 11, color: colors.mutedDark },
  statV: { fontFamily: fonts.monoBold, fontSize: 17, color: colors.paper, marginTop: 3 },
  section: { fontFamily: fonts.black, fontSize: 20, color: colors.paper, paddingHorizontal: 20, marginTop: 22, marginBottom: 8 },
  record: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.darkCard, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16 },
  hist: { fontFamily: fonts.body, fontSize: 15, lineHeight: 23, color: '#D8D8D2', marginHorizontal: 20, marginTop: 10 },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 16, marginTop: 14 },
  fact: { fontFamily: fonts.body, fontSize: 12.5, color: colors.paper, backgroundColor: colors.darkLine, borderWidth: 1, borderColor: '#2E2E2B', borderRadius: 99, paddingVertical: 7, paddingHorizontal: 12, overflow: 'hidden' },
  cta: { marginHorizontal: 16, marginTop: 18, height: 54, borderRadius: 99, backgroundColor: ACCENT, alignItems: 'center', justifyContent: 'center' },
  source: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 16, color: colors.muted, marginHorizontal: 20, marginTop: 18 },
});
