import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { LibraryMap } from '@/components/ayni/library-map';
import {
  ActionRow,
  AppButton,
  BodyText,
  Card,
  Eyebrow,
  NoticeBanner,
  ScreenTitle,
} from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { getMatchingStudents } from '@/domain/demo-reducer';

export default function MapScreen() {
  const { width } = useWindowDimensions();
  const { state, dispatch } = useDemo();
  const registration = state.registration;

  useEffect(() => {
    if (!registration) router.replace('/registro');
  }, [registration]);

  if (!registration) return null;

  const matches = getMatchingStudents(registration);
  const hasMatch = matches.length > 0;
  const isDesktop = width >= Layout.desktopBreakpoint;

  function simulateInvitation() {
    dispatch({ type: 'SIMULATE_INVITATION' });
    router.push('/invitacion');
  }

  return (
    <AppShell step={2}>
      {state.notice ? (
        <NoticeBanner onDismiss={() => dispatch({ type: 'CLEAR_NOTICE' })}>
          {state.notice}
        </NoticeBanner>
      ) : null}
      <Card>
        <Eyebrow>S03 · Mapa</Eyebrow>
        <ScreenTitle>Búsqueda activa</ScreenTitle>
        <Text style={styles.summary}>
          {registration.course} · {registration.topic} · {registration.availabilityMinutes} min
        </Text>

        <View style={[styles.responsive, isDesktop && styles.responsiveDesktop]}>
          <View style={styles.mapColumn}>
            <LibraryMap
              hasMatch={hasMatch}
              onOpenProfile={() => router.push('/estudiante/a12')}
            />
            <BodyText muted>
              {hasMatch
                ? 'Toca el marcador de A12 para consultar su disponibilidad.'
                : 'No hay coincidencias para estos datos en el mapa de ejemplo.'}
            </BodyText>
            <ActionRow>
              <AppButton label="Editar mi registro" onPress={() => router.push('/registro')} variant="secondary" />
              {state.request.status === 'pending' ? (
                <AppButton
                  label="Ver solicitud pendiente"
                  onPress={() => router.push('/estudiante/a12')}
                  variant="secondary"
                />
              ) : null}
            </ActionRow>
          </View>

          <View style={styles.invitationPanel}>
            <Text style={styles.panelTitle}>Invitación de ejemplo</Text>
            <BodyText muted>
              Prueba el recorrido de quien recibe una invitación de A08 para estudiar Método simplex.
            </BodyText>
            <AppButton
              fullWidth
              label="Simular invitación recibida"
              onPress={simulateInvitation}
              variant="secondary"
            />
            <View style={styles.privacyNote}>
              <Text style={styles.privacyTitle}>Privacidad progresiva</Text>
              <Text style={styles.privacyText}>
                Antes de aceptar solo se muestran alias, tema y zona. La mesa exacta aparece dentro
                de la sesión.
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  summary: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 23,
  },
  responsive: { gap: Spacing.xl },
  responsiveDesktop: { alignItems: 'stretch', flexDirection: 'row' },
  mapColumn: { flex: 1.35, gap: Spacing.lg },
  invitationPanel: {
    backgroundColor: Colors.sage,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    flex: 0.8,
    gap: Spacing.lg,
    padding: Spacing.lg,
  },
  panelTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 18,
    fontWeight: '800',
  },
  privacyNote: {
    backgroundColor: 'rgba(255, 254, 250, 0.72)',
    borderRadius: Radius.sm,
    gap: 5,
    padding: Spacing.md,
  },
  privacyTitle: {
    color: Colors.primary,
    fontFamily: Fonts?.sans,
    fontSize: 13,
    fontWeight: '800',
  },
  privacyText: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 13,
    lineHeight: 19,
  },
});
