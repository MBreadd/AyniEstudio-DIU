import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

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
  const params = useLocalSearchParams<{ start?: string | string[] }>();
  const { state, dispatch } = useDemo();
  const registration = state.registration;
  const startParam = Array.isArray(params.start) ? params.start[0] : params.start;
  const [isSearching, setIsSearching] = useState(startParam === '1');

  useEffect(() => {
    if (!registration) router.replace('/registro');
  }, [registration]);

  useEffect(() => {
    if (!isSearching) return;

    const timer = setTimeout(() => setIsSearching(false), 900);
    return () => clearTimeout(timer);
  }, [isSearching]);

  if (!registration) return null;

  const matches = getMatchingStudents(registration);
  const hasMatch = matches.length > 0;
  const isDesktop =
    width >= Layout.desktopBreakpoint &&
    !(Platform.OS === 'web' && width >= Layout.presentationBreakpoint);

  function simulateInvitation() {
    dispatch({ type: 'SIMULATE_INVITATION' });
    router.push('/invitacion');
  }

  return (
    <AppShell guideVariant={isSearching ? 'searching' : undefined} step={2}>
      {state.notice ? (
        <NoticeBanner onDismiss={() => dispatch({ type: 'CLEAR_NOTICE' })}>
          {state.notice}
        </NoticeBanner>
      ) : null}

      {isSearching ? (
        <SearchingState
          course={registration.course}
          minutes={registration.availabilityMinutes}
          topic={registration.topic}
        />
      ) : (
        <Card>
          <View style={styles.headingBlock}>
            <Eyebrow>S03 · Búsqueda</Eyebrow>
            <ScreenTitle>
              {hasMatch ? 'Encontramos una coincidencia' : 'Sin coincidencias por ahora'}
            </ScreenTitle>
            <Text style={styles.summary}>
              {registration.course} · {registration.topic} · {registration.availabilityMinutes} min
            </Text>
          </View>

          <View style={[styles.responsive, isDesktop && styles.responsiveDesktop]}>
            <View style={styles.mapColumn}>
              <LibraryMap
                hasMatch={hasMatch}
                onOpenProfile={() => router.push('/estudiante/a12')}
              />
              <View style={styles.resultCaption}>
                <View style={[styles.resultDot, !hasMatch && styles.resultDotEmpty]} />
                <BodyText muted>
                  {hasMatch
                    ? 'A12 está en la Zona B y estudia el mismo tema.'
                    : 'Cambia el curso o el tema para volver a buscar.'}
                </BodyText>
              </View>
              <ActionRow>
                <AppButton
                  label="Editar preferencias"
                  onPress={() => router.push('/registro')}
                  variant="secondary"
                />
                {state.request.status === 'pending' ? (
                  <AppButton
                    label="Ver solicitud pendiente"
                    onPress={() => router.push('/estudiante/a12')}
                  />
                ) : null}
              </ActionRow>
            </View>

            <View style={styles.invitationPanel}>
              <View style={styles.invitationHeader}>
                <View style={styles.invitationAvatar}>
                  <Text style={styles.invitationAvatarText}>A08</Text>
                </View>
                <View style={styles.invitationCopy}>
                  <Text style={styles.panelTitle}>Prueba la invitación</Text>
                  <Text style={styles.panelMeta}>Método simplex · Zona B</Text>
                </View>
              </View>
              <BodyText muted>
                Simula el recorrido de quien recibe una invitación para formar el microgrupo.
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
                  La mesa exacta aparece únicamente dentro de una sesión aceptada.
                </Text>
              </View>
            </View>
          </View>
        </Card>
      )}
    </AppShell>
  );
}

function SearchingState({ course, topic, minutes }: { course: string; topic: string; minutes: number }) {
  return (
    <Card style={styles.searchingCard}>
      <View accessibilityLiveRegion="polite" style={styles.searchVisual}>
        <View style={[styles.searchRing, styles.searchRingOuter]} />
        <View style={[styles.searchRing, styles.searchRingInner]} />
        <ActivityIndicator color={Colors.primary} size="large" />
      </View>
      <Eyebrow>One Tap Request</Eyebrow>
      <ScreenTitle>Buscando coincidencias…</ScreenTitle>
      <BodyText muted>
        Revisamos tema, disponibilidad y zona dentro de la Biblioteca Central.
      </BodyText>
      <View style={styles.searchSummary}>
        <Text numberOfLines={1} style={styles.searchSummaryCourse}>
          {course}
        </Text>
        <Text numberOfLines={1} style={styles.searchSummaryTopic}>
          {topic} · {minutes} min
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  headingBlock: { gap: Spacing.sm },
  summary: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
  },
  responsive: { gap: Spacing.lg },
  responsiveDesktop: { alignItems: 'stretch', flexDirection: 'row' },
  mapColumn: { flex: 1.35, gap: Spacing.lg },
  resultCaption: { alignItems: 'flex-start', flexDirection: 'row', gap: Spacing.sm },
  resultDot: {
    backgroundColor: '#47A36D',
    borderRadius: 5,
    height: 10,
    marginTop: 6,
    width: 10,
  },
  resultDotEmpty: { backgroundColor: Colors.amberBorder },
  invitationPanel: {
    backgroundColor: '#F1F5EF',
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    flex: 0.8,
    gap: Spacing.md,
    padding: Spacing.md,
  },
  invitationHeader: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  invitationAvatar: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  invitationAvatarText: {
    color: Colors.white,
    fontFamily: Fonts?.sans,
    fontSize: 11,
    fontWeight: '900',
  },
  invitationCopy: { flex: 1, gap: 2 },
  panelTitle: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 15, fontWeight: '900' },
  panelMeta: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 11 },
  privacyNote: {
    backgroundColor: 'rgba(255, 254, 250, 0.78)',
    borderRadius: Radius.sm,
    gap: 4,
    padding: Spacing.sm,
  },
  privacyTitle: { color: Colors.primary, fontFamily: Fonts?.sans, fontSize: 11, fontWeight: '900' },
  privacyText: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 11, lineHeight: 16 },
  searchingCard: { alignItems: 'center', paddingVertical: Spacing.xxl },
  searchVisual: {
    alignItems: 'center',
    height: 132,
    justifyContent: 'center',
    marginBottom: Spacing.sm,
    position: 'relative',
    width: 132,
  },
  searchRing: {
    borderColor: Colors.primarySoft,
    borderRadius: 999,
    borderWidth: 2,
    position: 'absolute',
  },
  searchRingOuter: { height: 126, width: 126 },
  searchRingInner: { height: 84, width: 84 },
  searchSummary: {
    alignSelf: 'stretch',
    backgroundColor: Colors.sage,
    borderRadius: Radius.md,
    gap: 3,
    padding: Spacing.md,
  },
  searchSummaryCourse: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 13,
    fontWeight: '800',
  },
  searchSummaryTopic: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 11 },
});
