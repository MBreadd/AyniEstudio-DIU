import { router, useIsFocused } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import {
  ActionRow,
  AppButton,
  BodyText,
  Card,
  Eyebrow,
  ScreenTitle,
} from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { STUDENTS } from '@/data/mock-data';

export default function InvitationScreen() {
  const { state, dispatch } = useDemo();
  const isFocused = useIsFocused();
  const inviter = STUDENTS.a08;
  const canView = Boolean(state.registration) && state.invitation.status === 'received';

  useEffect(() => {
    if (!isFocused) return;
    if (!state.registration) router.replace('/registro');
    else if (state.session.status === 'active') router.replace('/sesion');
    else if (state.invitation.status !== 'received') router.replace('/mapa');
  }, [isFocused, state.invitation.status, state.registration, state.session.status]);

  if (!canView) return null;

  function accept() {
    dispatch({ type: 'ACCEPT_INVITATION' });
  }

  function reject() {
    dispatch({ type: 'REJECT_INVITATION' });
  }

  return (
    <AppShell maxWidth={Layout.formMax} step={2}>
      <Card>
        <Eyebrow>S05 · Solicitud recibida</Eyebrow>
        <View style={styles.identity}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{inviter.alias}</Text>
          </View>
          <ScreenTitle>Quiere estudiar contigo</ScreenTitle>
        </View>
        <View style={styles.invitationInfo}>
          <Text style={styles.course}>{inviter.course}</Text>
          <Text style={styles.topic}>
            {inviter.topic} · {inviter.zone}
          </Text>
        </View>
        <View style={styles.privacyInfo}>
          <Text style={styles.privacyTitle}>Tú decides si participar</Text>
          <BodyText muted>
            Aceptar revelará la mesa acordada a los integrantes. Rechazar conserva tu registro y
            regresa al mapa.
          </BodyText>
        </View>
        <ActionRow>
          <AppButton label="Aceptar invitación" onPress={accept} />
          <AppButton label="Rechazar" onPress={reject} variant="secondary" />
        </ActionRow>
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  identity: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  avatar: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 26,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  avatarText: { color: Colors.white, fontFamily: Fonts?.sans, fontSize: 12, fontWeight: '900' },
  invitationInfo: {
    backgroundColor: '#F0F5ED',
    borderRadius: Radius.md,
    gap: Spacing.sm,
    padding: Spacing.md,
  },
  course: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '900',
  },
  topic: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 16, lineHeight: 24 },
  privacyInfo: {
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  privacyTitle: {
    color: Colors.primary,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    fontWeight: '800',
  },
});
