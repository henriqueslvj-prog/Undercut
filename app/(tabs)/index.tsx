import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Chip, FadeUp, GridStripe, Photo, PressableScale, s, useCountdown } from '../../src/components/ui';
import { articles, feedArticleIds, getArticle, leadArticleId } from '../../src/data/articles';
import { getCircuit } from '../../src/data/circuits';
import { nextRace } from '../../src/data/race';
import { driverStandings, getTeam } from '../../src/data/teams';
import { colors, fonts, palette, PaletteKey } from '../../src/theme';

const CATS: { id: string; label: string; color: PaletteKey; icon: string }[] = [
  { id: 'all', label: 'Para você', color: 'red', icon: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z' },
  { id: 'race', label: 'Corrida', color: 'papaya', icon: 'M4 21V4M4 4h13l-2 4 2 4H4' },
  { id: 'teams', label: 'Equipes', color: 'blue', icon: 'M4 20V9l8-5 8 5v11' },
  { id: 'tech', label: 'Técnica', color: 'teal', icon: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3' },
  { id: 'hist', label: 'História', color: 'pink', icon: 'M12 7v5l3 2M12 3a9 9 0 110 18 9 9 0 010-18z' },
];

function today() {
  const d = new Date();
  const wd = d.toLocaleDateString('pt-BR', { weekday: 'long' });
  const day = d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
  return { wd: wd.charAt(0).toUpperCase() + wd.slice(1) + ',', day };
}

export default function Home() {
  const insets = useSafeAreaInsets();
  const [cat, setCat] = useState('all');
  const cd = useCountdown(nextRace.startUtc);
  const lead = getArticle(leadArticleId)!;
  const yas = getCircuit(nextRace.circuitId)!;
  const { wd, day } = today();

  return (
    <ScrollView style={{ backgroundColor: colors.chalk }} contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 140 }}>
      <View style={{ paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
        <View>
          <Text style={s.titleMuted}>{wd}</Text>
          <Text style={s.title}>{day}</Text>
          <GridStripe style={{ marginTop: 10 }} />
        </View>
        <PressableScale onPress={() => router.replace('/intro')} accessibilityLabel="Rever abertura" style={st.uc}>
          <Text style={st.ucText}>UC</Text>
        </PressableScale>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingVertical: 16 }}>
        {CATS.map((c) => (
          <Chip
            key={c.id} label={c.label} color={c.color} active={cat === c.id} onPress={() => setCat(c.id)}
            icon={
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke={cat === c.id ? palette[c.color][1] : palette[c.color][0]} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <Path d={c.icon} />
              </Svg>
            }
          />
        ))}
      </ScrollView>

      <Text style={[st.section, { color: colors.f1Red }]}>Principais</Text>
      <View style={{ paddingHorizontal: 16, gap: 12, marginTop: 12 }}>
        <FadeUp>
          <PressableScale onPress={() => router.push(`/article/${lead.id}`)} style={st.leadCard}>
            <Photo color={lead.color} height={230} placeholder={lead.heroPlaceholder} credit="Foto: [FOTÓGRAFO] / [AGÊNCIA OU SITE]" />
            <View style={{ padding: 16 }}>
              <Text style={[st.kicker, { color: '#00897A' }]}>{lead.kicker}</Text>
              <Text style={st.leadTitle}>{lead.title}</Text>
              <Text style={st.meta}>{lead.ago} · {lead.minutes} min de leitura</Text>
            </View>
          </PressableScale>
        </FadeUp>
        {feedArticleIds.map((id, i) => {
          const a = getArticle(id)!;
          return (
            <FadeUp key={id} delay={120 + i * 90}>
              <PressableScale onPress={() => router.push(`/article/${a.id}`)} style={st.rowCard}>
                <View style={{ flex: 1 }}>
                  <Text style={[st.kicker, { color: a.color }]}>{a.kicker}</Text>
                  <Text style={st.rowTitle}>{a.title}</Text>
                  <Text style={st.meta}>{a.ago} · {a.minutes} min</Text>
                  <Text style={st.credit}>Foto: {a.hero ? a.hero.credit.replace(' · cortesia Alpine', '') : '[AGÊNCIA OU SITE]'}</Text>
                </View>
                <Photo source={a.hero?.source} color={a.color} height={104} radius={16} style={{ width: 104 }} />
              </PressableScale>
            </FadeUp>
          );
        })}
      </View>

      <PressableScale onPress={() => router.navigate('/(tabs)/race')} style={st.raceCard}>
        <View style={st.raceTop}>
          <Text style={[st.kicker, { color: palette.papaya[0] }]}>● PRÓXIMA CORRIDA</Text>
          <Text style={[s.mono, { color: colors.paper, fontSize: 13 }]}>{cd.d}d {cd.h}:{cd.m}:{cd.s}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 18, paddingRight: 10, paddingBottom: 14 }}>
          <View style={{ flex: 1 }}>
            <Text style={st.raceName}>ABU DHABI GP</Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.mutedDark, marginTop: 4 }}>Yas Marina · {nextRace.dates} · Final</Text>
            <Text style={{ fontFamily: fonts.semibold, fontSize: 12, color: palette.papaya[0], marginTop: 10 }}>Ver pista em 3D →</Text>
          </View>
          <Svg width={110} height={110} viewBox="0 0 200 200">
            <Path d={yas.d} fill="none" stroke={colors.paper} strokeWidth={5} strokeLinejoin="round" />
          </Svg>
        </View>
      </PressableScale>

      <View style={{ paddingHorizontal: 20, marginTop: 26, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Text style={s.sectionTitle}>Mundial de pilotos</Text>
        <Text style={st.meta}>após o Catar</Text>
      </View>
      <View style={st.standings}>
        {driverStandings.slice(0, 6).map((r, i) => {
          const t = getTeam(r.team)!;
          return (
            <View key={r.name} style={[st.row, i === 5 && { borderBottomWidth: 0 }]}>
              <Text style={[s.mono, { width: 18, color: colors.muted, fontSize: 12 }]}>{i + 1}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: fonts.black, fontSize: 16, color: colors.ink }}>{r.name}</Text>
                <Text style={{ fontFamily: fonts.body, fontSize: 12.5, color: colors.muted }}>{t.name}</Text>
              </View>
              <View style={st.barBg}><View style={{ height: 6, width: `${Math.round((r.points / 427) * 100)}%`, backgroundColor: t.color, borderRadius: 9 }} /></View>
              <View style={[st.pts, { backgroundColor: t.color }]}><Text style={[s.mono, { color: t.ink, fontSize: 14 }]}>{r.points}</Text></View>
            </View>
          );
        })}
      </View>
      <Text style={[st.meta, { marginHorizontal: 20, marginTop: 10 }]}>{articles.length} notícias hoje</Text>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  uc: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  ucText: { fontFamily: fonts.display, fontSize: 16, color: colors.f1Red },
  section: { fontFamily: fonts.black, fontSize: 28, letterSpacing: -0.5, paddingHorizontal: 20 },
  leadCard: { backgroundColor: colors.card, borderRadius: 24, overflow: 'hidden' },
  kicker: { fontFamily: fonts.monoBold, fontSize: 11, letterSpacing: 0.5 },
  leadTitle: { fontFamily: fonts.black, fontSize: 23, lineHeight: 27, letterSpacing: -0.3, color: colors.ink, marginTop: 6 },
  meta: { fontFamily: fonts.body, fontSize: 12.5, color: colors.muted, marginTop: 8 },
  credit: { fontFamily: fonts.body, fontSize: 10.5, color: colors.mutedDark, marginTop: 3 },
  rowCard: { backgroundColor: colors.card, borderRadius: 22, padding: 14, flexDirection: 'row', gap: 12, alignItems: 'center' },
  rowTitle: { fontFamily: fonts.black, fontSize: 17, lineHeight: 21, color: colors.ink, marginTop: 5 },
  raceCard: { marginHorizontal: 16, marginTop: 24, backgroundColor: colors.ink, borderRadius: 26, overflow: 'hidden' },
  raceTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingTop: 16 },
  raceName: { fontFamily: fonts.display, fontSize: 30, color: colors.paper },
  standings: { marginHorizontal: 16, marginTop: 10, backgroundColor: colors.card, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, height: 62, borderBottomWidth: 1, borderBottomColor: colors.line },
  barBg: { width: 64, height: 6, borderRadius: 9, backgroundColor: colors.line, overflow: 'hidden' },
  pts: { minWidth: 56, alignItems: 'center', borderRadius: 8, paddingVertical: 5, paddingHorizontal: 6 },
});
