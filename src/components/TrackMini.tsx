import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const AnimatedPath = Animated.createAnimatedComponent(Path);

/** Traçado 2D que se desenha ao aparecer (cards da lista de pistas). */
export default function TrackMini({ d, length, color, size = 120, strokeWidth = 6, delay = 0 }: {
  d: string; length: number; color: string; size?: number; strokeWidth?: number; delay?: number;
}) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    v.setValue(0);
    Animated.timing(v, { toValue: 1, duration: 1800, delay, easing: Easing.bezier(0.6, 0, 0.2, 1), useNativeDriver: false }).start();
  }, [d, delay, v]);
  return (
    <Svg width="100%" height={size} viewBox="0 0 200 200">
      <AnimatedPath
        d={d} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round"
        strokeDasharray={`${length}`} strokeDashoffset={v.interpolate({ inputRange: [0, 1], outputRange: [length, 0] })}
      />
    </Svg>
  );
}
