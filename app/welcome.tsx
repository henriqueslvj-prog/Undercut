import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { FadeUp, GridStripe, PressableScale } from '../src/components/ui';
import { colors, fonts } from '../src/theme';

const FEATURES = [
  { icon: 'M3 17l6-6 4 4 8-8M14 7h7v7', title: 'Corridas ao vivo', text: 'Pista em 3D, horários no seu fuso e clima de cada GP.', color: '#FF8000' },
  { icon: 'M5 4h11a2 2 0 012 2v13a1 1 0 01-1 1H6a2 2 0 01-2-2V5a1 1 0 011-1zM8 8h6M8 12h6M8 16h3', title: 'Notícias das equipes', text: 'As histórias que movem o grid, de todas as 11 equipes.', color: '#00D7B6' },
  { icon: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', title: 'Siga seus favoritos', text: 'Alertas e destaques da sua equipe primeiro.', color: '#FF87BC' },
];

export default function Welcome() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[st.root, { paddingTop: insets.top + 70, paddingBottom: insets.bottom + 24 }]}>
      <View style={{ alignItems: 'center' }}>
        <FadeUp><Text style={st.h1}>Bem-vindo ao</Text></FadeUp>
        <FadeUp delay={150}><Text style={st.brand}>UNDERCUT</Text></FadeUp>
        <FadeUp delay={250}><GridStripe width={22} style={{ marginTop: 8 }} /></FadeUp>
      </View>
      <View style={{ gap: 26, marginTop: 44 }}>
        {FEATURES.map((f, i) => (
          <FadeUp key={f.title} delay={450 + i * 160} style={st.feature}>
            <Svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke={f.color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
              <Path d={f.icon} />
            </Svg>
            <View style={{ flex: 1 }}>
              <Text style={st.fTitle}>{f.title}</Text>
              <Text style={st.fText}>{f.text}</Text>
            </View>
          </FadeUp>
        ))}
      </View>
      <View style={{ flex: 1 }} />
      <Text style={st.privacy}>Usamos sua atividade no app só para personalizar notícias e alertas. Você pode mudar isso nos Ajustes.</Text>
      <PressableScale onPress={() => router.push('/pick-teams')} style={st.cta}>
        <Text style={st.ctaText}>Continuar</Text>
      </PressableScale>
    </View>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black, paddingHorizontal: 30 },
  h1: { fontFamily: fonts.black, fontSize: 42, letterSpacing: -1, color: colors.paper },
  brand: { fontFamily: fonts.display, fontSize: 62, color: colors.f1Red, lineHeight: 70 },
  feature: { flexDirection: 'row', gap: 18, alignItems: 'flex-start' },
  fTitle: { fontFamily: fonts.bold, fontSize: 17, color: colors.paper },
  fText: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: '#C9C9C2', marginTop: 3 },
  privacy: { fontFamily: fonts.body, fontSize: 11.5, lineHeight: 16, color: '#8B8B85', marginBottom: 16 },
  cta: { height: 56, borderRadius: 99, backgroundColor: colors.f1Red, alignItems: 'center', justifyContent: 'center' },
  ctaText: { fontFamily: fonts.bold, fontSize: 17, color: '#FFFFFF' },
});
