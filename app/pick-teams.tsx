import { router } from 'expo-router';
import React, { useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeUp, PressableScale, TeamLogo } from '../src/components/ui';
import { teams } from '../src/data/teams';
import { useAppState } from '../src/state/AppState';
import { colors, fonts } from '../src/theme';

function TeamTile({ id, index, on, onToggle }: { id: string; index: number; on: boolean; onToggle: () => void }) {
  const t = teams.find((x) => x.id === id)!;
  const fill = React.useRef(new Animated.Value(on ? 1 : 0)).current;
  React.useEffect(() => {
    Animated.spring(fill, { toValue: on ? 1 : 0, useNativeDriver: false, speed: 14, bounciness: 6 }).start();
  }, [on, fill]);
  return (
    <FadeUp delay={index * 45} style={{ width: '48.5%' }}>
      <PressableScale onPress={onToggle} accessibilityRole="checkbox" accessibilityState={{ checked: on }} style={[st.tile, { borderColor: on ? t.color : '#2A2A28' }]}>
        <Animated.View style={[st.fill, { backgroundColor: t.color, height: fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
        <TeamLogo logo={t.logo} size={46} radius={14} />
        <Text style={[st.name, { color: on ? t.ink : colors.paper }]}>{t.name.toUpperCase()}</Text>
        <Animated.View style={[st.check, { transform: [{ scale: fill }] }]}><Text style={st.checkText}>✓</Text></Animated.View>
      </PressableScale>
    </FadeUp>
  );
}

export default function PickTeams() {
  const insets = useSafeAreaInsets();
  const { setFollows, setOnboarded } = useAppState();
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const finish = () => {
    setFollows(picked);
    setOnboarded(true);
    router.replace('/(tabs)');
  };
  const n = picked.length;
  return (
    <View style={st.root}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 40, paddingHorizontal: 16, paddingBottom: 160 }}>
        <View style={{ paddingHorizontal: 8 }}>
          <Text style={st.step}>PASSO 2 DE 2</Text>
          <Text style={st.h1}>Para quem{'\n'}você torce?</Text>
          <Text style={st.sub}>Escolha uma ou mais. Suas equipes aparecem primeiro no app.</Text>
        </View>
        <View style={st.grid}>
          {teams.map((t, i) => <TeamTile key={t.id} id={t.id} index={i} on={picked.includes(t.id)} onToggle={() => toggle(t.id)} />)}
        </View>
      </ScrollView>
      <View style={[st.footer, { paddingBottom: insets.bottom + 24 }]}>
        <PressableScale onPress={finish} style={[st.cta, { backgroundColor: n ? colors.f1Red : '#1F1F1D' }]}>
          <Text style={st.ctaText}>{n ? `Continuar com ${n} ${n > 1 ? 'equipes' : 'equipe'}` : 'Pular por enquanto'}</Text>
        </PressableScale>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  step: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, color: colors.muted },
  h1: { fontFamily: fonts.black, fontSize: 34, lineHeight: 36, letterSpacing: -0.5, color: colors.paper, marginTop: 8 },
  sub: { fontFamily: fonts.body, fontSize: 14, color: colors.mutedDark, marginTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, marginTop: 20 },
  tile: { height: 118, borderRadius: 22, borderWidth: 2, backgroundColor: '#141414', padding: 12, overflow: 'hidden' },
  fill: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  name: { fontFamily: fonts.display, fontSize: 19, marginTop: 12 },
  check: { position: 'absolute', top: 10, right: 10, width: 26, height: 26, borderRadius: 13, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' },
  checkText: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 28, paddingTop: 16, backgroundColor: 'rgba(0,0,0,0.85)' },
  cta: { height: 56, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  ctaText: { fontFamily: fonts.bold, fontSize: 17, color: '#FFFFFF' },
});
