import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { PressableScale } from '../../src/components/ui';
import { fonts, gridStripe, palette, PaletteKey } from '../../src/theme';

// Cada aba tem a sua cor do grid; a pílula desliza e troca de cor.
const TABS: { name: string; label: string; icon: string; color: PaletteKey; dark?: boolean }[] = [
  { name: 'index', label: 'Hoje', icon: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', color: 'red' },
  { name: 'race', label: 'Corrida', icon: 'M4 21V4M4 4h13l-2 4 2 4H4', color: 'papaya', dark: true },
  { name: 'circuits', label: 'Pistas', icon: 'M7 20c-3 0-4-3-2-5l4-4c2-2 1-5-1-6M17 4c3 0 4 3 2 5l-6 6c-2 2-1 5 2 5', color: 'teal' },
  { name: 'teams', label: 'Equipes', icon: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6', color: 'blue' },
  { name: 'saved', label: 'Salvos', icon: 'M6 3h12v18l-6-4-6 4z', color: 'pink' },
];

interface TabBarProps {
  state: { index: number; routes: { key: string; name: string }[] };
  navigation: { navigate: (name: string) => void; emit: (e: { type: 'tabPress'; target: string; canPreventDefault: true }) => { defaultPrevented: boolean } };
}

function FloatingTabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const [w, setW] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const current = TABS.find((t) => t.name === state.routes[state.index].name) ?? TABS[0];
  const dark = !!current.dark;
  const slot = (w - 10) / TABS.length;

  useEffect(() => {
    Animated.spring(x, { toValue: state.index * slot, useNativeDriver: true, speed: 16, bounciness: 4 }).start();
  }, [state.index, slot, x]);

  return (
    <View style={[st.wrap, { bottom: insets.bottom + 10 }]} pointerEvents="box-none">
      <View style={st.navShadow}>
        <BlurView intensity={60} tint={dark ? 'dark' : 'light'} style={[st.nav, { backgroundColor: dark ? 'rgba(40,40,38,0.6)' : 'rgba(255,255,255,0.6)' }]} onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)}>
          <View style={st.stripe}>{gridStripe.map((c) => <View key={c} style={{ flex: 1, backgroundColor: c }} />)}</View>
          {w > 0 && (
            <Animated.View style={[st.pill, { width: slot, backgroundColor: palette[current.color][0], transform: [{ translateX: x }] }]} />
          )}
          {state.routes.map((route, i) => {
            const tab = TABS.find((t) => t.name === route.name);
            if (!tab) return null;
            const focused = state.index === i;
            const fg = focused ? palette[tab.color][1] : dark ? '#F6F5F0' : '#121212';
            return (
              <Pressable
                key={route.key}
                accessibilityRole="tab"
                accessibilityState={{ selected: focused }}
                onPress={() => {
                  const ev = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                  if (!focused && !ev.defaultPrevented) navigation.navigate(route.name);
                }}
                style={st.tab}
              >
                {!focused && <View style={[st.dot, { backgroundColor: palette[tab.color][0] }]} />}
                <Svg width={21} height={21} viewBox="0 0 24 24" fill="none" stroke={fg} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
                  <Path d={tab.icon} />
                </Svg>
                <Text style={[st.label, { color: fg }]}>{tab.label}</Text>
              </Pressable>
            );
          })}
        </BlurView>
      </View>
      <PressableScale accessibilityLabel="Buscar" style={[st.search, { backgroundColor: dark ? 'rgba(40,40,38,0.85)' : 'rgba(255,255,255,0.9)' }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={dark ? '#F6F5F0' : '#121212'} strokeWidth={2.2}>
          <Circle cx={11} cy={11} r={7} />
          <Path d="M20 20l-3.5-3.5" />
        </Svg>
      </PressableScale>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false, animation: 'fade' }}
      tabBar={(props) => <FloatingTabBar {...(props as unknown as TabBarProps)} />}
    >
      {TABS.map((t) => <Tabs.Screen key={t.name} name={t.name} options={{ title: t.label }} />)}
    </Tabs>
  );
}

const st = StyleSheet.create({
  wrap: { position: 'absolute', left: 14, right: 14, flexDirection: 'row', gap: 10, alignItems: 'center' },
  navShadow: { flex: 1, borderRadius: 99, shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  nav: { height: 64, borderRadius: 99, overflow: 'hidden', flexDirection: 'row', padding: 5, borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)' },
  stripe: { position: 'absolute', left: 28, right: 28, top: 0, height: 3, flexDirection: 'row', gap: 2 },
  pill: { position: 'absolute', top: 5, bottom: 5, left: 5, borderRadius: 99 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  dot: { position: 'absolute', top: 8, right: '28%', width: 6, height: 6, borderRadius: 3 },
  label: { fontFamily: fonts.semibold, fontSize: 10.5 },
  search: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)', shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
});
