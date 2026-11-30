import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import F1Car from '../src/components/F1Car';
import { GridStripe } from '../src/components/ui';
import { useAppState } from '../src/state/AppState';
import { colors, fonts } from '../src/theme';

const LETTERS = 'UNDERCUT'.split('');
const SPEED_LINES = [
  { top: -88, color: '#FFFFFF', w: 140, h: 2, delay: 0 },
  { top: -48, color: colors.f1Red, w: 220, h: 3, delay: 50 },
  { top: -16, color: '#FFFFFF', w: 180, h: 2, delay: 100 },
  { top: 32, color: colors.f1Red, w: 260, h: 4, delay: 20 },
  { top: 52, color: '#FFFFFF', w: 120, h: 2, delay: 150 },
  { top: 82, color: '#888888', w: 300, h: 2, delay: 80 },
];

/**
 * Abertura: cinco luzes de largada acendem e apagam, um carro cruza a tela
 * deixando um rastro de luz e a marca UNDERCUT entra deslizando.
 * Toque em qualquer ponto para pular.
 */
export default function Intro() {
  const { width, height } = useWindowDimensions();
  const { onboarded } = useAppState();
  const [lit, setLit] = useState(0);
  const lightsOut = useRef(new Animated.Value(0)).current;
  const car = useRef(new Animated.Value(0)).current;
  const lines = useRef(SPEED_LINES.map(() => new Animated.Value(0))).current;
  const letters = useRef(LETTERS.map(() => new Animated.Value(0))).current;
  const kerb = useRef(new Animated.Value(0)).current;
  const extras = useRef(new Animated.Value(0)).current;
  const exit = useRef(new Animated.Value(0)).current;
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    router.replace(onboarded ? '/(tabs)' : '/welcome');
  };

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    [1, 2, 3, 4, 5].forEach((n, i) => at(500 + i * 420, () => setLit(n)));
    at(3000, () => {
      setLit(0);
      Animated.timing(lightsOut, { toValue: 1, duration: 500, useNativeDriver: true }).start();
      Animated.timing(car, { toValue: 1, duration: 1050, easing: Easing.bezier(0.55, 0, 0.25, 1), useNativeDriver: true }).start();
      Animated.stagger(40, lines.map((v) => Animated.timing(v, { toValue: 1, duration: 480, easing: Easing.out(Easing.quad), useNativeDriver: true }))).start();
    });
    at(3550, () => {
      Animated.stagger(55, letters.map((v) => Animated.timing(v, { toValue: 1, duration: 650, easing: Easing.bezier(0.2, 0.9, 0.2, 1), useNativeDriver: true }))).start();
      Animated.timing(kerb, { toValue: 1, duration: 700, delay: 550, easing: Easing.bezier(0.2, 0.8, 0.2, 1), useNativeDriver: true }).start();
      Animated.timing(extras, { toValue: 1, duration: 600, delay: 900, useNativeDriver: true }).start();
    });
    at(6000, () => Animated.timing(exit, { toValue: 1, duration: 500, useNativeDriver: true }).start(finish));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const roadY = height * 0.56;
  const carX = car.interpolate({ inputRange: [0, 0.6, 1], outputRange: [-340, width * 0.4, width + 80] });

  return (
    <Pressable style={st.root} onPress={finish} accessibilityLabel="Pular abertura">
      <View style={[st.floor, { top: roadY + 40 }]} />

      <Animated.View style={[st.lights, { top: height * 0.3, opacity: lightsOut.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }), transform: [{ translateY: lightsOut.interpolate({ inputRange: [0, 1], outputRange: [0, -60] }) }] }]}>
        <View style={st.gantry} />
        <View style={{ flexDirection: 'row', gap: 14 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <View key={n} style={st.pod}>
              {[0, 1].map((k) => <View key={k} style={[st.bulb, lit >= n && st.bulbOn]} />)}
            </View>
          ))}
        </View>
        <Text style={st.lightsText}>{lit === 5 ? 'AGUARDE…' : lit ? `LUZES ${lit} / 5` : 'PREPARE-SE'}</Text>
      </Animated.View>

      {lines.map((v, i) => {
        const l = SPEED_LINES[i];
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute', top: roadY + l.top, left: 0, width: l.w, height: l.h, borderRadius: 3, backgroundColor: l.color,
              opacity: v.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 0] }),
              transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [-l.w, width + 40] }) }],
            }}
          />
        );
      })}

      <Animated.View style={{ position: 'absolute', top: roadY - 20, left: 0, transform: [{ translateX: carX }] }}>
        <F1Car color={colors.f1Red} width={300} />
      </Animated.View>

      <Animated.View
        style={[st.logo, {
          top: height * 0.36,
          opacity: exit.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
          transform: [{ scale: exit.interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] }) }],
        }]}
      >
        <View style={{ flexDirection: 'row' }}>
          {LETTERS.map((ch, i) => (
            <Animated.Text
              key={i}
              style={[st.letter, {
                color: i < 5 ? colors.paper : colors.f1Red,
                opacity: letters[i],
                transform: [
                  { translateX: letters[i].interpolate({ inputRange: [0, 1], outputRange: [-60, 0] }) },
                  { skewX: letters[i].interpolate({ inputRange: [0, 1], outputRange: ['-18deg', '0deg'] }) },
                ],
              }]}
            >
              {ch}
            </Animated.Text>
          ))}
        </View>
        <Animated.View style={[st.kerb, { transform: [{ scaleX: kerb }] }]}>
          {Array.from({ length: 9 }).map((_, i) => <View key={i} style={{ flex: 1, backgroundColor: i % 2 ? colors.paper : colors.f1Red }} />)}
        </Animated.View>
        <Animated.View style={{ opacity: extras, alignItems: 'center' }}>
          <GridStripe width={20} style={{ marginTop: 14 }} />
          <Text style={st.tagline}>Ganhe a posição antes de todo mundo.</Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black, overflow: 'hidden' },
  floor: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#0E0E0E', borderTopWidth: 2, borderTopColor: '#2A2A28' },
  lights: { position: 'absolute', left: 0, right: 0, alignItems: 'center', gap: 10 },
  gantry: { width: 280, height: 10, borderRadius: 5, backgroundColor: '#1A1A1A' },
  pod: { width: 40, padding: 6, borderRadius: 12, backgroundColor: '#111', gap: 6, alignItems: 'center' },
  bulb: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#1C1C1C' },
  bulbOn: { backgroundColor: '#FF2A1A', shadowColor: '#FF2A1A', shadowOpacity: 0.9, shadowRadius: 12, shadowOffset: { width: 0, height: 0 }, elevation: 8 },
  lightsText: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 3, color: '#55554F', marginTop: 12 },
  logo: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  letter: { fontFamily: fonts.display, fontSize: 62, lineHeight: 70 },
  kerb: { width: 250, height: 7, marginTop: 10, borderRadius: 2, overflow: 'hidden', flexDirection: 'row', transformOrigin: 'left' },
  tagline: { fontFamily: fonts.body, fontSize: 14, color: colors.mutedDark, marginTop: 16 },
});
