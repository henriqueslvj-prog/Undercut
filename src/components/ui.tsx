import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated, Image, ImageSourcePropType, Pressable, PressableProps, StyleProp,
  StyleSheet, Text, View, ViewStyle,
} from 'react-native';
import { colors, fonts, gridStripe, palette, PaletteKey } from '../theme';

/** Botão que encolhe levemente ao toque (com vibração curta). */
export function PressableScale({ style, children, onPress, haptic = true, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; haptic?: boolean; children: React.ReactNode }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  return (
    <Pressable
      {...rest}
      onPressIn={() => to(0.96)}
      onPressOut={() => to(1)}
      onPress={(e) => { if (haptic) Haptics.selectionAsync().catch(() => {}); onPress?.(e); }}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}

/** Entrada em cascata: sobe e aparece. */
export function FadeUp({ delay = 0, children, style }: { delay?: number; children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 550, delay, useNativeDriver: true }).start();
  }, [delay, v]);
  return (
    <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] }]}>
      {children}
    </Animated.View>
  );
}

/** Faixa com as cores das 11 equipes. */
export function GridStripe({ width = 18, height = 4, style }: { width?: number; height?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ flexDirection: 'row', gap: 3 }, style]}>
      {gridStripe.map((c) => <View key={c} style={{ width, height, borderRadius: 2, backgroundColor: c }} />)}
    </View>
  );
}

/** Título grande de tela (estilo Apple News) com a faixa do grid. */
export function ScreenTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <View>
      <Text style={s.titleMuted}>{kicker}</Text>
      <Text style={s.title}>{title}</Text>
      <GridStripe style={{ marginTop: 10 }} />
    </View>
  );
}

/** Filtro/categoria colorido. */
export function Chip({ label, active, color, onPress, icon }: { label: string; active: boolean; color: PaletteKey; onPress: () => void; icon?: React.ReactNode }) {
  const [bg, fg] = palette[color];
  return (
    <PressableScale onPress={onPress} style={[s.chip, { backgroundColor: active ? bg : colors.card }]}>
      {icon ?? <View style={[s.dot, { backgroundColor: bg }]} />}
      <Text style={[s.chipText, { color: active ? fg : colors.ink }]}>{label}</Text>
    </PressableScale>
  );
}

/** Logo da equipe num quadro branco com borda na cor do time. */
export function TeamLogo({ logo, color, size = 60, radius = 18 }: { logo?: ImageSourcePropType; color?: string; size?: number; radius?: number }) {
  return (
    <View style={[s.logoBox, { width: size, height: size, borderRadius: radius, borderColor: color ?? 'transparent' }]}>
      {logo
        ? <Image source={logo} style={{ width: size * 0.78, height: size * 0.78 }} resizeMode="contain" />
        : <Text style={s.logoMissing}>LOGO</Text>}
    </View>
  );
}

/** Foto com legenda de crédito no rodapé, ou espaço reservado listrado. */
export function Photo({ source, credit, placeholder, color, height, radius = 0, style }: {
  source?: ImageSourcePropType; credit?: string; placeholder?: string; color: string; height: number; radius?: number; style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ height, borderRadius: radius, overflow: 'hidden', backgroundColor: color, justifyContent: 'center', alignItems: 'center' }, style]}>
      {source
        ? <Image source={source} style={StyleSheet.absoluteFill} resizeMode="cover" />
        : <Text style={s.placeholder}>{placeholder ?? 'FOTO'}</Text>}
      {credit ? (
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.6)']} style={s.creditBar}>
          <Text style={s.credit}>{credit}</Text>
        </LinearGradient>
      ) : null}
    </View>
  );
}

/** Contagem regressiva até um instante (ms UTC). */
export function useCountdown(target: number) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const sec = Math.max(0, Math.floor((target - now) / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');
  return { d: pad(Math.floor(sec / 86400)), h: pad(Math.floor((sec % 86400) / 3600)), m: pad(Math.floor((sec % 3600) / 60)), s: pad(sec % 60) };
}

export const s = StyleSheet.create({
  titleMuted: { fontFamily: fonts.black, fontSize: 34, lineHeight: 36, letterSpacing: -0.8, color: '#9A9A93' },
  title: { fontFamily: fonts.black, fontSize: 34, lineHeight: 36, letterSpacing: -0.8, color: colors.ink },
  chip: { height: 40, paddingHorizontal: 16, borderRadius: 99, flexDirection: 'row', alignItems: 'center', gap: 7 },
  chipText: { fontFamily: fonts.semibold, fontSize: 14 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  logoBox: { backgroundColor: '#FFFFFF', borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  logoMissing: { fontFamily: fonts.mono, fontSize: 9, color: '#55554F' },
  placeholder: { fontFamily: fonts.mono, fontSize: 10, color: 'rgba(255,255,255,0.8)', textAlign: 'center', paddingHorizontal: 12 },
  creditBar: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 18, paddingBottom: 7, paddingHorizontal: 12 },
  credit: { fontFamily: fonts.medium, fontSize: 10, color: 'rgba(255,255,255,0.92)' },
  sectionTitle: { fontFamily: fonts.black, fontSize: 24, letterSpacing: -0.4, color: colors.ink },
  mono: { fontFamily: fonts.mono },
});
