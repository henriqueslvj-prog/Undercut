import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Chip, FadeUp, PressableScale, s, ScreenTitle, TeamLogo } from '../../src/components/ui';
import { teams } from '../../src/data/teams';
import { useAppState } from '../../src/state/AppState';
import { colors, fonts, PaletteKey } from '../../src/theme';

const FILTERS: { id: string; label: string; color: PaletteKey }[] = [
  { id: 'all', label: 'Todas', color: 'red' },
  { id: 'fav', label: 'Seguindo', color: 'papaya' },
  { id: 'top', label: 'Top 4', color: 'teal' },
  { id: 'mid', label: 'Pelotão', color: 'blue' },
  { id: 'new', label: 'Estreantes', color: 'pink' },
];

function Star({ on, onPress, label }: { on: boolean; onPress: () => void; label: string }) {
  const scale = useRef(new Animated.Value(1)).current;
  const press = () => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.25, useNativeDriver: true, speed: 50 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 12 }),
    ]).start();
    onPress();
  };
  return (
    <Pressable onPress={press} accessibilityLabel={label} accessibilityState={{ selected: on }}>
      <Animated.View style={[st.star, { backgroundColor: on ? colors.ink : colors.chalk, transform: [{ scale }] }]}>
        <Svg width={18} height={18} viewBox="0 0 24 24" fill={on ? colors.f1Red : 'none'} stroke={on ? colors.f1Red : colors.ink} strokeWidth={1.8}>
          <Path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
        </Svg>
      </Animated.View>
    </Pressable>
  );
}

export default function Teams() {
  const insets = useSafeAreaInsets();
  const { follows, toggleFollow } = useAppState();
  const [f, setF] = useState('all');
  const list = teams
    .filter((t) => (f === 'all' ? true : f === 'fav' ? follows.includes(t.id) : t.tag === f))
    .sort((a, b) => Number(follows.includes(b.id)) - Number(follows.includes(a.id)));

  return (
    <ScrollView style={{ backgroundColor: colors.chalk }} contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 140 }}>
      <View style={{ paddingHorizontal: 20 }}><ScreenTitle kicker="Temporada 2026" title="Equipes" /></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingVertical: 16 }}>
        {FILTERS.map((x) => <Chip key={x.id} label={x.label} color={x.color} active={f === x.id} onPress={() => setF(x.id)} />)}
      </ScrollView>
      {list.length === 0 && <Text style={st.empty}>Você ainda não segue nenhuma equipe. Toque na estrela de um card.</Text>}
      <View style={{ paddingHorizontal: 16, gap: 10 }}>
        {list.map((t, i) => (
          <FadeUp key={t.id} delay={i * 40} style={st.card}>
            <View style={st.top}>
              <PressableScale onPress={() => router.push(`/team/${t.id}`)} accessibilityLabel={`Abrir ${t.name}`}>
                <TeamLogo logo={t.logo} color={t.color} />
              </PressableScale>
              <Pressable style={{ flex: 1 }} onPress={() => router.push(`/team/${t.id}`)}>
                <Text style={st.name}>{t.name}</Text>
                <Text style={st.drivers}>{t.drivers[0].first} {t.drivers[0].last} · {t.drivers[1].first} {t.drivers[1].last}</Text>
              </Pressable>
              <View style={[st.pts, { backgroundColor: t.color }]}><Text style={[s.mono, { color: t.ink, fontSize: 13 }]}>{t.points}</Text></View>
              <Star on={follows.includes(t.id)} onPress={() => toggleFollow(t.id)} label={`Seguir ${t.name}`} />
            </View>
            <Pressable style={st.news} onPress={() => router.push(t.newsArticleId ? `/article/${t.newsArticleId}` : `/team/${t.id}`)}>
              <View style={[st.thumb, { backgroundColor: t.color }]}>
                {t.thumb && <Image source={t.thumb} style={StyleSheet.absoluteFill} resizeMode="cover" />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.mono, { fontSize: 10, color: colors.muted }]}>ÚLTIMA NOTÍCIA</Text>
                <Text style={st.newsTitle}>{t.latestNews}</Text>
              </View>
            </Pressable>
          </FadeUp>
        ))}
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 24, overflow: 'hidden' },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  name: { fontFamily: fonts.black, fontSize: 18, color: colors.ink },
  drivers: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 2 },
  pts: { minWidth: 52, alignItems: 'center', borderRadius: 8, paddingVertical: 5, paddingHorizontal: 6 },
  star: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  news: { flexDirection: 'row', gap: 12, alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.line, paddingHorizontal: 14, paddingVertical: 10 },
  thumb: { width: 54, height: 54, borderRadius: 12, overflow: 'hidden' },
  newsTitle: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 18, color: colors.ink, marginTop: 2 },
  empty: { fontFamily: fonts.body, fontSize: 14, color: colors.muted, paddingHorizontal: 20, marginBottom: 12 },
});
