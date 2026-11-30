import React from 'react';
import Svg, { Circle, Path, Rect, Text as SvgText } from 'react-native-svg';

/** Carro de F1 genérico, visto de lado (desenho próprio do Undercut, sem pintura de equipe). */
export default function F1Car({ color, width = 300 }: { color: string; width?: number }) {
  const h = (width * 70) / 240;
  return (
    <Svg width={width} height={h} viewBox="0 0 240 70">
      <Rect x={2} y={10} width={30} height={6} rx={1.5} fill="#F6F5F0" />
      <Rect x={10} y={14} width={7} height={28} fill="#2A2A28" />
      <Path d="M14 46 L40 38 L84 34 L118 25 L152 24 L168 32 L210 35 L222 41 L210 46 L22 48 Z" fill={color} />
      <Path d="M60 40 L208 39 L214 42 L60 44 Z" fill="#F6F5F0" />
      <Path d="M120 25 Q136 12 154 24" fill="none" stroke="#1A1A1A" strokeWidth={4} strokeLinecap="round" />
      <Rect x={200} y={45} width={34} height={5} rx={2} fill="#F6F5F0" />
      <SvgText x={88} y={38} fontSize={11} fontWeight="bold" fill="#F6F5F0">UC</SvgText>
      <Circle cx={52} cy={48} r={15} fill="#141414" />
      <Circle cx={52} cy={48} r={6.5} fill="#3A3A36" />
      <Circle cx={186} cy={48} r={14} fill="#141414" />
      <Circle cx={186} cy={48} r={6} fill="#3A3A36" />
    </Svg>
  );
}
