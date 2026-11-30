import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, PanResponder, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors, fonts } from '../theme';
import { samplePath } from './track';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  /** Caminho SVG normalizado em 200 x 200. */
  d: string;
  /** Comprimento aproximado do caminho (para a animação de desenho). */
  length: number;
  accent: string;
  size?: number;
  height?: number;
  label?: string;
}

/**
 * Pista em pseudo-3D: camadas empilhadas dão espessura, a vista é inclinada
 * com perspectiva e o usuário gira arrastando. Um carro percorre o traçado.
 */
export default function Track3D({ d, length, accent, size = 270, height = 330, label = 'ARRASTE PARA GIRAR' }: Props) {
  const rx = useRef(new Animated.Value(56)).current;
  const rz = useRef(new Animated.Value(-12)).current;
  const sway = useRef(new Animated.Value(0)).current;
  const draw = useRef(new Animated.Value(0)).current;
  const lap = useRef(new Animated.Value(0)).current;
  const start = useRef({ rx: 56, rz: -12 });
  const cur = useRef({ rx: 56, rz: -12 });

  useEffect(() => {
    const idX = rx.addListener(({ value }) => { cur.current.rx = value; });
    const idZ = rz.addListener(({ value }) => { cur.current.rz = value; });
    return () => { rx.removeListener(idX); rz.removeListener(idZ); };
  }, [rx, rz]);

  useEffect(() => {
    draw.setValue(0);
    lap.setValue(0);
    Animated.timing(draw, { toValue: 1, duration: 2200, easing: Easing.bezier(0.6, 0, 0.2, 1), useNativeDriver: false }).start();
    const lapLoop = Animated.loop(Animated.timing(lap, { toValue: 1, duration: 7000, easing: Easing.linear, useNativeDriver: false }));
    const swayLoop = Animated.loop(Animated.sequence([
      Animated.timing(sway, { toValue: 1, duration: 4500, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
      Animated.timing(sway, { toValue: 0, duration: 4500, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
    ]));
    lapLoop.start();
    swayLoop.start();
    return () => { lapLoop.stop(); swayLoop.stop(); };
  }, [d, draw, lap, sway]);

  const pan = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => { start.current = { ...cur.current }; },
    onPanResponderMove: (_, g) => {
      rz.setValue(start.current.rz + g.dx * 0.5);
      rx.setValue(Math.max(10, Math.min(75, start.current.rx - g.dy * 0.35)));
    },
  }), [rx, rz]);

  const { pts, t } = useMemo(() => samplePath(d), [d]);
  const carX = lap.interpolate({ inputRange: t, outputRange: pts.map((p) => p.x) });
  const carY = lap.interpolate({ inputRange: t, outputRange: pts.map((p) => p.y) });
  const dashOffset = draw.interpolate({ inputRange: [0, 1], outputRange: [length, 0] });
  const rotZ = Animated.add(rz, sway.interpolate({ inputRange: [0, 1], outputRange: [-6, 6] }));

  const layers = [{ y: 10, c: '#1E1E1C', w: 16 }, { y: 7, c: '#2A2A27', w: 13 }, { y: 4, c: '#3A3A36', w: 10 }, { y: 2, c: '#4E4E49', w: 7 }];

  return (
    <View style={[st.stage, { height }]} {...pan.panHandlers}>
      <Animated.View
        style={{
          width: size, height: size,
          transform: [
            { perspective: 900 },
            { rotateX: rx.interpolate({ inputRange: [0, 90], outputRange: ['0deg', '90deg'] }) },
            { rotateZ: rotZ.interpolate({ inputRange: [-720, 720], outputRange: ['-720deg', '720deg'] }) },
          ],
        }}
      >
        <View style={[st.floor, { borderRadius: 26 }]} />
        {layers.map((l) => (
          <Svg key={l.y} width={size} height={size} viewBox="0 0 200 200" style={[StyleSheet.absoluteFill, { transform: [{ translateY: l.y }] }]}>
            <Path d={d} fill="none" stroke={l.c} strokeWidth={l.w} strokeLinejoin="round" strokeLinecap="round" />
          </Svg>
        ))}
        <Svg width={size} height={size} viewBox="0 0 200 200" style={StyleSheet.absoluteFill}>
          <AnimatedPath d={d} fill="none" stroke={colors.paper} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${length}`} strokeDashoffset={dashOffset} />
          <AnimatedCircle cx={carX} cy={carY} r={7.5} fill={accent} opacity={0.25} />
          <AnimatedCircle cx={carX} cy={carY} r={4} fill={accent} />
        </Svg>
      </Animated.View>
      <Text style={st.label}>{label}</Text>
    </View>
  );
}

const st = StyleSheet.create({
  stage: { alignItems: 'center', justifyContent: 'center' },
  floor: {
    position: 'absolute', left: -18, right: -18, top: -18, bottom: -18,
    backgroundColor: '#121211', borderWidth: 1, borderColor: '#232320',
    transform: [{ translateY: 16 }],
  },
  label: { position: 'absolute', bottom: 4, fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, color: colors.muted },
});
