import { router } from 'expo-router';
import { useEffect } from 'react';

import { AppShell } from '@/components/ayni/app-shell';
import { ActionRow, AppButton, BodyText, Card, Eyebrow, ScreenTitle } from '@/components/ayni/ui';
import { Layout } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';

export default function FinishedSessionScreen() {
  const { state, dispatch, resetDemo } = useDemo();
  const canView = state.session.status === 'finished';

  useEffect(() => {
    if (state.session.status === 'active') router.replace('/sesion');
    else if (state.session.status !== 'finished') router.replace(state.registration ? '/mapa' : '/');
  }, [state.registration, state.session.status]);

  if (!canView) return null;

  function returnToMap() {
    dispatch({ type: 'RETURN_TO_MAP' });
    router.replace('/mapa');
  }

  async function returnHome() {
    await resetDemo();
    router.replace('/');
  }

  return (
    <AppShell maxWidth={Layout.formMax} step={3}>
      <Card>
        <Eyebrow>Biblioteca Central</Eyebrow>
        <ScreenTitle>Sesión finalizada</ScreenTitle>
        <BodyText>Has salido del grupo de estudio de la mesa 6.</BodyText>
        <ActionRow>
          <AppButton label="Volver al mapa" onPress={returnToMap} />
          <AppButton label="Inicio" onPress={() => void returnHome()} variant="secondary" />
        </ActionRow>
      </Card>
    </AppShell>
  );
}
