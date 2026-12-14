import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import {
  ActionRow,
  AppButton,
  BodyText,
  Card,
  Eyebrow,
  InfoRow,
  NoticeBanner,
  ScreenTitle,
} from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { STUDENTS } from '@/data/mock-data';
import type { StudentProfile } from '@/domain/types';

export async function generateStaticParams(): Promise<Record<string, string>[]> {
  return [{ id: 'a12' }];
}

export default function StudentProfileScreen() {
  const params = useLocalSearchParams<{ id: string | string[] }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { state, dispatch } = useDemo();
  const profile = id && id in STUDENTS ? STUDENTS[id as StudentProfile['id']] : null;

  useEffect(() => {
    if (!state.registration) router.replace('/registro');
  }, [state.registration]);

  if (!state.registration) return null;

  if (!profile || profile.id !== 'a12') {
    return (
      <AppShell maxWidth={Layout.formMax} step={2}>
        <Card>
          <ScreenTitle>Perfil no disponible</ScreenTitle>
          <BodyText>Este estudiante no forma parte del escenario de demostración.</BodyText>
          <AppButton label="Volver al mapa" onPress={() => router.replace('/mapa')} />
        </Card>
      </AppShell>
    );
  }

  const pending = state.request.status === 'pending' && state.request.toStudentId === profile.id;

  function cancelRequest() {
    dispatch({ type: 'CANCEL_REQUEST' });
    router.replace('/mapa');
  }

  return (
    <AppShell maxWidth={Layout.formMax} step={2}>
      <AppButton label="← Mapa" onPress={() => router.replace('/mapa')} variant="ghost" />
      <Card>
        <Eyebrow>{pending ? 'S04b · Solicitud' : 'S04 · Perfil'}</Eyebrow>
        <View style={styles.identity}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile.alias}</Text>
          </View>
          <View style={styles.identityCopy}>
            <ScreenTitle>{pending ? 'Solicitud enviada' : `${profile.alias} coincide contigo`}</ScreenTitle>
            <Text style={styles.identityStatus}>Disponible ahora · {profile.availabilityMinutes} min</Text>
          </View>
        </View>
        <View style={styles.profilePanel}>
          <InfoRow label="Curso" value={profile.course} />
          <InfoRow label="Tema" value={profile.topic} />
          <InfoRow label="Ubicación" value={profile.zone} />
        </View>

        {pending ? (
          <>
            <NoticeBanner>
              Solicitud enviada a {profile.alias} · Esperando respuesta. Vigencia simulada:{' '}
              {state.request.displayTimeRemaining} min. Aún no se ha iniciado una sesión activa.
            </NoticeBanner>
            <View accessibilityState={{ disabled: true }} style={styles.pendingButton}>
              <Text style={styles.pendingButtonText}>Solicitud pendiente de aceptación</Text>
            </View>
            <ActionRow>
              <AppButton label="Volver al mapa" onPress={() => router.replace('/mapa')} />
              <AppButton label="Cancelar solicitud" onPress={cancelRequest} variant="danger" />
            </ActionRow>
          </>
        ) : (
          <>
            <BodyText muted>
              El alias protege la identidad del estudiante. La mesa exacta solo se mostrará después
              de aceptar una invitación.
            </BodyText>
            <AppButton
              label="Solicitar estudiar"
              onPress={() => dispatch({ type: 'SEND_REQUEST', studentId: profile.id })}
            />
          </>
        )}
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
  avatarText: { color: Colors.white, fontFamily: Fonts?.sans, fontSize: 13, fontWeight: '900' },
  identityCopy: { flex: 1, gap: 3 },
  identityStatus: { color: '#3E7A5C', fontFamily: Fonts?.sans, fontSize: 11, fontWeight: '800' },
  profilePanel: {
    backgroundColor: '#F0F5ED',
    borderRadius: Radius.md,
    gap: Spacing.md,
    padding: Spacing.md,
  },
  pendingButton: {
    alignItems: 'center',
    backgroundColor: '#DFE7E5',
    borderColor: Colors.border,
    borderRadius: Radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 48,
    padding: Spacing.md,
  },
  pendingButtonText: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
