import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { Choices, ROLE_LABELS } from '@/components/ayni/choices';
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
import { GROUP_CAPACITY, SCENARIO_REGISTRATION, SIMPLEX_GROUP } from '@/data/mock-data';
import { getLibraryGroups } from '@/domain/demo-reducer';
import type { StudyGroup } from '@/domain/types';

export default function MapScreen() {
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams<{ start?: string | string[] }>();
  const { state, dispatch } = useDemo();
  const registration = state.registration ?? SCENARIO_REGISTRATION;
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [floor, setFloor] = useState<StudyGroup['floor']>(1);
  const [availability, setAvailability] = useState<'all' | 'open'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const startParam = Array.isArray(params.start) ? params.start[0] : params.start;
  const [isSearching, setIsSearching] = useState(startParam === '1');

  useEffect(() => {
    if (!isSearching) return;

    const timer = setTimeout(() => setIsSearching(false), 900);
    return () => clearTimeout(timer);
  }, [isSearching]);

  const course = selectedCourse ?? registration.course;
  const topic = course === registration.course ? registration.topic : '';
  const groups = getLibraryGroups(course, topic, floor, availability === 'open');
  const hasSimplex = groups.some((group) => group.id === SIMPLEX_GROUP.id);
  const courses = [...new Set([registration.course, SIMPLEX_GROUP.course, 'Cálculo', 'Física', 'Bases de datos'])];
  const isDesktop =
    width >= Layout.desktopBreakpoint &&
    !(Platform.OS === 'web' && width >= Layout.presentationBreakpoint);

  function simulateInvitation() {
    dispatch({ type: 'SIMULATE_INVITATION' });
    router.push('/invitacion');
  }

  return (
    <AppShell guideVariant={isSearching ? 'searching' : groups.length === 0 ? 'no-results' : hasSimplex ? undefined : 'groups'} step={2}>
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
              {hasSimplex ? 'Encontramos una coincidencia' : groups.length ? 'Encuentra tu grupo' : 'Sin coincidencias por ahora'}
            </ScreenTitle>
            <Text style={styles.summary}>
              {[course, topic, ROLE_LABELS[state.preferences.role]].filter(Boolean).join(' · ')}
            </Text>
          </View>

          <View style={[styles.responsive, isDesktop && styles.responsiveDesktop]}>
            <View style={styles.mapColumn}>
              <AppButton
                accessibilityState={{ expanded: showFilters }}
                label={showFilters ? 'Ocultar filtros' : 'Filtros de búsqueda'}
                onPress={() => setShowFilters(!showFilters)}
                variant="secondary"
              />
              {showFilters && (
                <View style={styles.filters}>
                  <Choices label="Curso" options={courses.map((value) => ({ value, label: value }))}
                    value={course} onChange={setSelectedCourse} />
                  <Choices<StudyGroup['floor']> label="Ubicación" value={floor} onChange={setFloor}
                    options={[{ value: 1, label: 'Piso 1' }, { value: 2, label: 'Piso 2' }]} />
                  <Choices<'all' | 'open'> label="Disponibilidad" value={availability} onChange={setAvailability}
                    options={[{ value: 'all', label: 'Todos' }, { value: 'open', label: 'Con cupos' }]} />
                </View>
              )}
              {hasSimplex && (
                <LibraryMap hasMatch onOpenProfile={() => router.push('/estudiante/a12')} />
              )}
              {groups.filter((group) => group.id !== SIMPLEX_GROUP.id).map((group) => (
                <GroupResult key={group.id} group={group} />
              ))}
              <View style={styles.resultCaption}>
                <View style={[styles.resultDot, groups.length === 0 && styles.resultDotEmpty]} />
                <BodyText muted>
                  {hasSimplex
                    ? 'A12 está en la Zona B y estudia el mismo tema.'
                    : groups.length
                      ? `${groups.length} ${groups.length === 1 ? 'grupo' : 'grupos'} · Piso ${floor}`
                      : 'Prueba con otro curso, piso o disponibilidad.'}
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
                    onPress={() => router.navigate('/sesion')}
                  />
                ) : null}
              </ActionRow>
            </View>

            {state.session.status !== 'active' && <View style={styles.invitationPanel}>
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
            </View>}
          </View>
        </Card>
      )}
    </AppShell>
  );
}

function GroupResult({ group }: { group: StudyGroup }) {
  const free = GROUP_CAPACITY - group.occupied;
  const availability = free === 0 ? 'Grupo completo' : free === 1 ? '1 lugar libre' : `${free} lugares libres`;

  return (
    <Pressable
      accessibilityHint="Abre la ficha del grupo"
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/grupo/[id]', params: { id: group.id } })}
      style={({ pressed }) => [styles.groupResult, pressed && styles.groupPressed]}>
      <View style={styles.invitationCopy}>
        <Text style={styles.panelTitle}>{group.topic}</Text>
        <Text style={styles.panelMeta}>{availability} · {group.minutes} min</Text>
      </View>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={styles.seats}>
        {Array.from({ length: GROUP_CAPACITY }, (_, index) => (
          <View key={index} style={[styles.seat, index < group.occupied && styles.seatOccupied]} />
        ))}
      </View>
    </Pressable>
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
  filters: { backgroundColor: Colors.canvas, padding: Spacing.md, borderRadius: Radius.md, gap: Spacing.md },
  groupResult: {
    alignItems: 'center', flexDirection: 'row', gap: Spacing.md, minHeight: 64,
    borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, padding: Spacing.md,
  },
  groupPressed: { backgroundColor: Colors.sage },
  seats: { flexDirection: 'row', gap: 4 },
  seat: { width: 10, height: 10, borderRadius: 5, borderColor: Colors.primary, borderWidth: 1 },
  seatOccupied: { backgroundColor: Colors.primary },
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
