import { Redirect } from 'expo-router';
import React from 'react';
import { useAppState } from '../src/state/AppState';

// Toda abertura do app começa pela animação de largada.
export default function Index() {
  const { ready } = useAppState();
  if (!ready) return null;
  return <Redirect href="/intro" />;
}
