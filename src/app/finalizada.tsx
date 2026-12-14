import { router, useIsFocused } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { ActionRow, AppButton, BodyText, Card, Eyebrow, ScreenTitle } from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';

export default function FinishedSessionScreen() {
  const { state, dispatch } = useDemo();
  const isFocused = useIsFocused();
  const canView = state.session.status === 'finished';

  useEffect(() => {
    if (!isFocused) return;
    if (state.session.status === 'active') router.replace('/sesion');
    else if (state.session.status !== 'finished') router.replace(state.registration ? '/mapa' : '/');
  }, [isFocused, state.registration, state.session.status]);

  if (!canView) return null;

  function returnToMap() {
    dispatch({ type: 'RETURN_TO_MAP' });
    router.replace('/mapa');
  }

  return (
    <AppShell maxWidth={Layout.formMax} step={3}>
      <Card>
        <View style={styles.successIcon}>
          <Text style={styles.successMark}>✓</Text>
        </View>
        <Eyebrow>Biblioteca Central</Eyebrow>
        <ScreenTitle>Sesión finalizada</ScreenTitle>
        <BodyText>Has salido del grupo de estudio{state.session.table ? ` · ${state.session.table}` : ''}.</BodyText>
        <ActionRow>
          <AppButton label="Volver al mapa" onPress={returnToMap} />
          <AppButton label="Inicio" onPress={() => router.replace('/')} variant="secondary" />
        </ActionRow>
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  successIcon: {
    alignItems: 'center',
    backgroundColor: Colors.sage,
    borderRadius: 30,
    height: 60,
    justifyContent: 'center',
    marginBottom: Spacing.xs,
    width: 60,
  },
  successMark: { color: Colors.primary, fontFamily: Fonts?.sans, fontSize: 28, fontWeight: '900' },
});
