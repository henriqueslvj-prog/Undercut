import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeUp, Photo, PressableScale, ScreenTitle } from '../../src/components/ui';
import { getArticle } from '../../src/data/articles';
import { useAppState } from '../../src/state/AppState';
import { colors, fonts } from '../../src/theme';

export default function Saved() {
  const insets = useSafeAreaInsets();
  const { saved } = useAppState();
  const items = saved.map(getArticle).filter((a): a is NonNullable<typeof a> => !!a);
  return (
    <ScrollView style={{ backgroundColor: colors.chalk }} contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 140, paddingHorizontal: 16 }}>
      <View style={{ paddingHorizontal: 4 }}><ScreenTitle kicker="Para ler depois" title="Salvos" /></View>
      {items.length === 0 ? (
        <Text style={st.empty}>Toque no marcador de uma notícia para guardar aqui e ler depois.</Text>
      ) : (
        <View style={{ gap: 10, marginTop: 18 }}>
          {items.map((a, i) => (
            <FadeUp key={a.id} delay={i * 60}>
              <PressableScale onPress={() => router.push(`/article/${a.id}`)} style={st.row}>
                <Photo source={a.hero?.source} color={a.color} height={76} radius={14} style={{ width: 76 }} />
                <View style={{ flex: 1 }}>
                  <Text style={[st.kicker, { color: a.color }]}>{a.kicker}</Text>
                  <Text style={st.title}>{a.title}</Text>
                </View>
              </PressableScale>
            </FadeUp>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  empty: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22, color: '#55554F', marginTop: 16, paddingHorizontal: 4 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: colors.card, borderRadius: 20, padding: 12 },
  kicker: { fontFamily: fonts.monoBold, fontSize: 10.5 },
  title: { fontFamily: fonts.bold, fontSize: 15, lineHeight: 19, color: colors.ink, marginTop: 4 },
});
