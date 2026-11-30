import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Track3D from '../../src/components/Track3D';
import { Photo, s, useCountdown } from '../../src/components/ui';
import { getArticle } from '../../src/data/articles';
import { getCircuit } from '../../src/data/circuits';
import { nextRace } from '../../src/data/race';
import { colors, fonts, palette } from '../../src/theme';

const ACCENT = palette.papaya[0];

export default function Race() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const cd = useCountdown(nextRace.startUtc);
  const c = getCircuit(nextRace.circuitId)!;
  const [open, setOpen] = useState(false);
  const sheet = useRef(new Animated.Value(0)).current;
  const closedTop = height - insets.bottom - 210;
  const openTop = insets.top + 80;

  const toggle = () => {
    Animated.spring(sheet, { toValue: open ? 0 : 1, useNativeDriver: true, speed: 14, bounciness: 3 }).start();
    setOpen(!open);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.night }}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 260 }}>
        <View style={st.header}>
          <View>
            <Text style={[st.kicker, { color: ACCENT }]}>RODADA FINAL · {nextRace.dates.toUpperCase()}</Text>
            <Text style={st.h1}>ABU DHABI</Text>
            <Text style={[st.h1, st.outline]}>GRAND PRIX</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[s.mono, { color: colors.paper, fontSize: 24 }]}>{cd.d}d</Text>
            <Text style={[s.mono, { color: colors.mutedDark, fontSize: 13 }]}>{cd.h}:{cd.m}:{cd.s}</Text>
          </View>
        </View>

        <Track3D d={c.d} length={c.L} accent={ACCENT} label="ARRASTE PARA GIRAR · TRAÇADO REAL" />

        <View style={st.statsRow}>
          {[['Extensão', `${c.len} km`], ['Voltas', String(c.laps)], ['Curvas', String(c.turns)], ['Clima', `${nextRace.weather.temp} seco`]].map(([k, v]) => (
            <View key={k} style={st.stat}><Text style={st.statK}>{k}</Text><Text style={st.statV}>{v}</Text></View>
          ))}
        </View>

        <Text style={st.section}>Horários <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.muted }}>· Brasília</Text></Text>
        <View style={{ paddingHorizontal: 16 }}>
          {nextRace.sessions.map((ss) => (
            <View key={ss.name} style={st.session}>
              <Text style={[s.mono, { width: 62, fontSize: 11, color: colors.muted }]}>{ss.day}</Text>
              <Text style={{ flex: 1, fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>{ss.name}</Text>
              <View style={[st.time, { backgroundColor: ss.main ? ACCENT : colors.darkLine }]}>
                <Text style={[s.mono, { color: ss.main ? colors.ink : colors.paper, fontSize: 14 }]}>{ss.time}</Text>
              </View>
            </View>
          ))}
        </View>
        <Text style={[st.note]}>{nextRace.weather.summary} · {nextRace.weather.note}</Text>
      </ScrollView>

      <Animated.View
        style={[st.sheet, {
          top: openTop, height: height - openTop + 40,
          transform: [{ translateY: sheet.interpolate({ inputRange: [0, 1], outputRange: [closedTop - openTop, 0] }) }],
        }]}
      >
        <Pressable onPress={toggle} accessibilityLabel={open ? 'Recolher notícias do GP' : 'Expandir notícias do GP'} style={{ paddingTop: 10, paddingBottom: 6 }}>
          <View style={st.handle} />
          <Text style={st.sheetTitle}>Notícias do GP</Text>
          <Text style={st.sheetSub}>O que está em jogo em Yas Marina</Text>
        </Pressable>
        <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 60 }}>
          {nextRace.newsIds.map((id) => {
            const a = getArticle(id)!;
            return (
              <Pressable key={id} onPress={() => router.push(`/article/${id}`)} style={st.newsRow}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: fonts.body, fontSize: 11.5, color: colors.mutedDark }}>{a.kicker} · {a.ago}</Text>
                  <Text style={{ fontFamily: fonts.bold, fontSize: 16, lineHeight: 20, color: colors.paper, marginTop: 4 }}>{a.title}</Text>
                </View>
                <Photo source={a.hero?.source} color={a.color} height={64} radius={12} style={{ width: 64 }} />
              </Pressable>
            );
          })}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const st = StyleSheet.create({
  header: { paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between' },
  kicker: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1 },
  h1: { fontFamily: fonts.display, fontSize: 46, lineHeight: 46, color: colors.paper, marginTop: 4 },
  outline: { color: '#4A4A45', marginTop: 0 },
  statsRow: { flexDirection: 'row', gap: 6, paddingHorizontal: 16, marginTop: 8 },
  stat: { flex: 1, backgroundColor: colors.darkCard, borderRadius: 14, padding: 10 },
  statK: { fontFamily: fonts.body, fontSize: 10.5, color: colors.mutedDark },
  statV: { fontFamily: fonts.monoBold, fontSize: 13.5, color: colors.paper, marginTop: 2 },
  section: { fontFamily: fonts.black, fontSize: 20, color: colors.paper, paddingHorizontal: 20, marginTop: 22, marginBottom: 6 },
  session: { flexDirection: 'row', alignItems: 'center', height: 52, borderBottomWidth: 1, borderBottomColor: colors.darkLine, paddingHorizontal: 4 },
  time: { borderRadius: 8, paddingVertical: 5, paddingHorizontal: 9 },
  note: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, paddingHorizontal: 20, marginTop: 14 },
  sheet: { position: 'absolute', left: 8, right: 8, backgroundColor: 'rgba(36,36,34,0.97)', borderRadius: 34, shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 20, elevation: 12 },
  handle: { width: 44, height: 5, borderRadius: 3, backgroundColor: '#5A5A55', alignSelf: 'center', marginBottom: 12 },
  sheetTitle: { fontFamily: fonts.black, fontSize: 24, color: colors.paper, paddingHorizontal: 22 },
  sheetSub: { fontFamily: fonts.body, fontSize: 14, color: colors.mutedDark, paddingHorizontal: 22 },
  newsRow: { flexDirection: 'row', gap: 12, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#3A3A36', paddingVertical: 14, paddingHorizontal: 8 },
});
