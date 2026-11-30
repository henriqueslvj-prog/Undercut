import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { FadeUp, Photo, PressableScale, s, TeamLogo } from '../../src/components/ui';
import { articles, getArticle } from '../../src/data/articles';
import { getTeam } from '../../src/data/teams';
import { useAppState } from '../../src/state/AppState';
import { colors, fonts } from '../../src/theme';

const TABS = ['Visão geral', 'Pilotos', 'Notícias'];

export default function TeamScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = getTeam(String(id));
  const insets = useSafeAreaInsets();
  const { follows, toggleFollow } = useAppState();
  const [tab, setTab] = useState(0);
  const [w, setW] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const marquee = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(x, { toValue: (tab * (w - 32)) / 3, useNativeDriver: true, speed: 16, bounciness: 4 }).start();
  }, [tab, w, x]);
  useEffect(() => {
    const loop = Animated.loop(Animated.timing(marquee, { toValue: 1, duration: 16000, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [marquee]);

  if (!t) return <View style={{ flex: 1, backgroundColor: colors.chalk }} />;
  const on = follows.includes(t.id);
  const teamArticles = t.newsArticleId
    ? articles.filter((a) => a.teamId === t.id).concat(getArticle('tie')!)
    : [getArticle('tie')!, getArticle('qat')!, getArticle('p3')!];

  return (
    <ScrollView style={{ backgroundColor: colors.chalk }} contentContainerStyle={{ paddingBottom: 60 }}>
      <View style={[st.hero, { backgroundColor: t.color, paddingTop: insets.top + 10 }]} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
        <View style={st.heroTop}>
          <PressableScale onPress={() => router.back()} accessibilityLabel="Voltar" style={st.back}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#F6F5F0" strokeWidth={2}><Path d="M15 5l-7 7 7 7" /></Svg>
          </PressableScale>
          <PressableScale onPress={() => toggleFollow(t.id)} style={[st.follow, { borderColor: t.ink, backgroundColor: on ? t.ink : 'transparent' }]}>
            <Text style={{ fontFamily: fonts.bold, fontSize: 13, color: on ? t.color : t.ink }}>{on ? '✓ Seguindo' : '+ Seguir'}</Text>
          </PressableScale>
        </View>
        <View style={st.id}>
          <TeamLogo logo={t.logo} size={76} radius={22} />
          <View style={{ flex: 1 }}>
            <Text style={[st.name, { color: t.ink }]}>{t.name.toUpperCase()}</Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: t.ink, marginTop: 4 }}>{t.base} · motor {t.engine} · {t.points} pts</Text>
          </View>
        </View>
        <View style={{ overflow: 'hidden', marginTop: 8 }}>
          <Animated.Text numberOfLines={1} style={[st.marquee, { color: t.ink, transform: [{ translateX: marquee.interpolate({ inputRange: [0, 1], outputRange: [0, -600] }) }] }]}>
            {`${t.name} · `.repeat(8).toUpperCase()}
          </Animated.Text>
        </View>
        <Photo
          source={t.carPhoto?.source} credit={t.carPhoto ? t.carPhoto.credit : `Foto: divulgação ${t.name} (kit de imprensa)`}
          placeholder="FOTO DO CARRO 2026 · KIT DE IMPRENSA" color="rgba(18,18,18,0.22)" height={150} radius={20} style={{ marginHorizontal: 16 }}
        />
        <View style={st.tabs}>
          {TABS.map((label, i) => (
            <Pressable key={label} onPress={() => setTab(i)} style={st.tab}>
              <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: t.ink, opacity: tab === i ? 1 : 0.55 }}>{label}</Text>
            </Pressable>
          ))}
          {w > 0 && <Animated.View style={[st.indicator, { width: (w - 32) / 3, backgroundColor: t.ink, transform: [{ translateX: x }] }]} />}
        </View>
      </View>

      <View style={{ padding: 16, paddingTop: 20 }} key={tab}>
        {tab === 0 && (
          <FadeUp>
            <Text style={st.story}>{t.story}</Text>
            <View style={st.facts}>
              {t.facts.map(([v, k]) => (
                <View key={k} style={st.fact}><Text style={st.factV}>{v}</Text><Text style={st.factK}>{k}</Text></View>
              ))}
            </View>
          </FadeUp>
        )}
        {tab === 1 && t.drivers.map((d, i) => (
          <FadeUp key={d.last} delay={i * 80} style={st.driver}>
            <View style={st.driverPhoto}><Text style={[s.mono, { fontSize: 8.5, color: colors.mutedDark, textAlign: 'center' }]}>FOTO{'\n'}OFICIAL</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.muted }}>{d.first}</Text>
              <Text style={st.driverName}>{d.last.toUpperCase()}</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 4 }}>P{d.position} no mundial</Text>
            </View>
            <View style={[st.badge, { backgroundColor: t.color }]}><Text style={[s.mono, { color: t.ink, fontSize: 15 }]}>{d.points}</Text></View>
          </FadeUp>
        ))}
        {tab === 2 && teamArticles.map((a, i) => (
          <FadeUp key={a.id} delay={i * 60}>
            <PressableScale onPress={() => router.push(`/article/${a.id}`)} style={st.newsRow}>
              <Photo source={a.hero?.source} color={t.color} height={76} radius={14} style={{ width: 76 }} />
              <View style={{ flex: 1 }}>
                <Text style={[s.mono, { fontSize: 10.5, color: colors.muted }]}>{a.ago.toUpperCase()}</Text>
                <Text style={{ fontFamily: fonts.bold, fontSize: 15, lineHeight: 19, color: colors.ink, marginTop: 4 }}>{a.title}</Text>
              </View>
            </PressableScale>
          </FadeUp>
        ))}
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  hero: { borderBottomLeftRadius: 34, borderBottomRightRadius: 34, overflow: 'hidden' },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  back: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(18,18,18,0.85)', alignItems: 'center', justifyContent: 'center' },
  follow: { height: 44, paddingHorizontal: 18, borderRadius: 99, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  id: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingTop: 18 },
  name: { fontFamily: fonts.display, fontSize: 38, lineHeight: 42 },
  marquee: { fontFamily: fonts.display, fontSize: 72, lineHeight: 80, width: 3000 },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 6 },
  tab: { flex: 1, height: 50, alignItems: 'center', justifyContent: 'center' },
  indicator: { position: 'absolute', left: 16, bottom: 0, height: 4, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  story: { fontFamily: fonts.body, fontSize: 15.5, lineHeight: 24, color: '#2A2A27', marginHorizontal: 4 },
  facts: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8, marginTop: 16 },
  fact: { width: '49%', backgroundColor: colors.card, borderRadius: 18, padding: 14 },
  factV: { fontFamily: fonts.display, fontSize: 28, color: colors.ink },
  factK: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 4 },
  driver: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderRadius: 22, padding: 12, marginBottom: 10 },
  driverPhoto: { width: 76, height: 76, borderRadius: 18, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  driverName: { fontFamily: fonts.display, fontSize: 24, color: colors.ink },
  badge: { borderRadius: 8, paddingVertical: 6, paddingHorizontal: 8 },
  newsRow: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: colors.card, borderRadius: 20, padding: 12, marginBottom: 10 },
});
