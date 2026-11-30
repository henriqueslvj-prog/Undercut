import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef } from 'react';
import { Animated, Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { FadeUp, Photo, PressableScale } from '../../src/components/ui';
import { getArticle } from '../../src/data/articles';
import { useAppState } from '../../src/state/AppState';
import { colors, fonts } from '../../src/theme';

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const a = getArticle(String(id));
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { saved, toggleSaved } = useAppState();
  const scrollY = useRef(new Animated.Value(0)).current;
  const contentH = useRef(1);
  const viewH = useRef(1);
  if (!a) return <View style={{ flex: 1, backgroundColor: colors.card }} />;
  const isSaved = saved.includes(a.id);

  const credits = a.hero
    ? [{ where: 'Capa', who: a.hero.credit.replace(' · cortesia Alpine', ''), lic: a.license ?? '' },
       ...a.figures.map((f, i) => ({ where: `Foto ${i + 2}`, who: f.credit, lic: a.license ?? '' }))]
    : [{ where: 'Capa', who: '[FOTÓGRAFO] / [AGÊNCIA OU SITE]', lic: 'Uso licenciado · [TIPO DE LICENÇA]' }];

  const progress = scrollY.interpolate({
    inputRange: [0, Math.max(1, contentH.current - viewH.current)], outputRange: [0, width], extrapolate: 'clamp',
  });

  return (
    <View style={{ flex: 1, backgroundColor: colors.card }}>
      <Animated.View style={[st.progress, { top: insets.top, width: progress }]} />
      <Animated.ScrollView
        scrollEventThrottle={16}
        onLayout={(e) => { viewH.current = e.nativeEvent.layout.height; }}
        onContentSizeChange={(_, h) => { contentH.current = h; }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
      >
        <Animated.View style={{ transform: [{ translateY: scrollY.interpolate({ inputRange: [-200, 0, 300], outputRange: [-100, 0, 120], extrapolate: 'clamp' }) }] }}>
          <Photo
            source={a.hero?.source} credit={a.hero ? `Foto: ${a.hero.credit}` : 'Foto: [FOTÓGRAFO] / [AGÊNCIA OU SITE]'}
            placeholder={a.heroPlaceholder} color={a.color} height={340} style={{ paddingBottom: 26 }}
          />
        </Animated.View>
        <View style={st.body}>
          <Text style={[st.kicker, { color: a.color }]}>{a.kicker}</Text>
          <Text style={st.title}>{a.title}</Text>
          <Text style={st.meta}>Redação Undercut · {a.minutes} min de leitura</Text>
          {a.body.map((p, i) => <FadeUp key={i} delay={i * 80}><Text style={st.p}>{p}</Text></FadeUp>)}
          {a.figures.map((f) => (
            <View key={f.caption} style={{ marginHorizontal: -22, marginTop: 22 }}>
              <Image source={f.source} style={{ width: '100%', aspectRatio: 1.5 }} resizeMode="cover" accessibilityLabel={f.caption} />
              <Text style={st.caption}>{f.caption} <Text style={{ color: colors.muted }}>Foto: {f.credit}</Text></Text>
            </View>
          ))}
          <View style={st.numbers}>
            {a.numbers.map(([v, k]) => (
              <View key={k}><Text style={st.numV}>{v}</Text><Text style={st.numK}>{k}</Text></View>
            ))}
          </View>
          <View style={st.credits}>
            <Text style={st.creditsTitle}>CRÉDITOS DAS IMAGENS</Text>
            {credits.map((c) => (
              <View key={c.where} style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                <Text style={[st.creditWhere]}>{c.where}</Text>
                <Text style={{ flex: 1, fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: '#3A3A36' }}>
                  <Text style={{ fontFamily: fonts.bold }}>{c.who}</Text>{c.lic ? `\n${c.lic}` : ''}
                </Text>
              </View>
            ))}
            <Text style={[st.meta, { marginTop: 14 }]}>Texto: Redação Undercut, com base nos resultados oficiais da temporada.</Text>
          </View>
        </View>
      </Animated.ScrollView>

      <View style={[st.actions, { top: insets.top + 10 }]}>
        <PressableScale onPress={() => router.back()} accessibilityLabel="Voltar" style={st.round}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#F6F5F0" strokeWidth={2}><Path d="M15 5l-7 7 7 7" /></Svg>
        </PressableScale>
        <PressableScale onPress={() => toggleSaved(a.id)} accessibilityLabel={isSaved ? 'Remover dos salvos' : 'Salvar notícia'} style={st.round}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill={isSaved ? '#F6F5F0' : 'none'} stroke="#F6F5F0" strokeWidth={2}><Path d="M6 3h12v18l-6-4-6 4z" /></Svg>
        </PressableScale>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  progress: { position: 'absolute', left: 0, height: 3, backgroundColor: colors.f1Red, zIndex: 10 },
  body: { backgroundColor: colors.card, marginTop: -26, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 80 },
  kicker: { fontFamily: fonts.monoBold, fontSize: 11, letterSpacing: 1 },
  title: { fontFamily: fonts.black, fontSize: 30, lineHeight: 34, letterSpacing: -0.6, color: colors.ink, marginTop: 8 },
  meta: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 10 },
  p: { fontFamily: fonts.body, fontSize: 17, lineHeight: 27, color: '#2A2A27', marginTop: 16 },
  caption: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: '#3A3A36', paddingHorizontal: 22, paddingTop: 8 },
  numbers: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.ink, borderRadius: 20, padding: 16, marginTop: 22 },
  numV: { fontFamily: fonts.display, fontSize: 30, color: colors.paper },
  numK: { fontFamily: fonts.body, fontSize: 11, color: colors.mutedDark },
  credits: { marginTop: 28, borderTopWidth: 1, borderTopColor: '#E6E5E0', paddingTop: 16 },
  creditsTitle: { fontFamily: fonts.monoBold, fontSize: 10.5, letterSpacing: 1, color: colors.muted },
  creditWhere: { fontFamily: fonts.mono, fontSize: 11, color: colors.muted, width: 48 },
  actions: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
  round: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(18,18,18,0.75)', alignItems: 'center', justifyContent: 'center' },
});
