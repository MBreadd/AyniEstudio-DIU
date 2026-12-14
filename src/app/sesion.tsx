import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import {
  ActionRow,
  AppButton,
  AppModal,
  BodyText,
  Card,
  Eyebrow,
  ScreenTitle,
  Tag,
} from '@/components/ayni/ui';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { STUDENTS } from '@/data/mock-data';
import type { StudentProfile } from '@/domain/types';

export default function SessionScreen() {
  const { state, dispatch } = useDemo();
  const [selectedMemberId, setSelectedMemberId] = useState<StudentProfile['id'] | null>(null);
  const [showFinish, setShowFinish] = useState(false);
  const canView = state.session.status === 'active';

  useEffect(() => {
    if (!state.registration) router.replace('/registro');
    else if (state.session.status === 'finished') router.replace('/finalizada');
    else if (state.session.status !== 'active') router.replace('/mapa');
  }, [state.registration, state.session.status]);

  const members = useMemo(
    () =>
      state.session.memberIds.map((id) => {
        const profile = STUDENTS[id];
        if (id !== 'me' || !state.registration) return profile;
        return {
          ...profile,
          course: state.registration.course,
          topic: state.registration.topic,
          availabilityMinutes: state.registration.availabilityMinutes,
          canHelpWith: state.registration.canHelpWith || 'Aún no indicado',
        };
      }),
    [state.registration, state.session.memberIds],
  );
  const selectedMember = members.find((member) => member.id === selectedMemberId) ?? null;

  if (!canView) return null;

  function finishSession() {
    setShowFinish(false);
    dispatch({ type: 'FINISH_SESSION' });
    router.replace('/finalizada');
  }

  return (
    <AppShell step={3}>
      <Card>
        <Eyebrow>S06 · Microgrupo</Eyebrow>
        <ScreenTitle>Sesión activa</ScreenTitle>
        <Tag>Estudiando</Tag>
        <View style={styles.meetingPanel}>
          <Text style={styles.meetingPlace}>
            {state.session.zone} · {state.session.table}
          </Text>
          <Text style={styles.meetingTime}>
            {state.session.remainingMinutes} min restantes en el escenario
          </Text>
        </View>

        <View style={styles.membersSection}>
          <Text style={styles.sectionTitle}>Integrantes ({members.length})</Text>
          <BodyText muted>Toca un integrante para consultar en qué puede ayudar.</BodyText>
          <View style={styles.memberGrid}>
            {members.map((member) => (
              <Pressable
                accessibilityHint="Abre la información de apoyo del integrante"
                accessibilityRole="button"
                key={member.id}
                onPress={() => setSelectedMemberId(member.id)}
                style={({ pressed }) => [styles.memberButton, pressed && styles.memberPressed]}>
                <View style={[styles.avatar, member.isCurrentUser && styles.avatarCurrent]}>
                  <Text style={styles.avatarText}>{member.alias}</Text>
                </View>
                <Text style={styles.memberAlias}>{member.alias}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <ActionRow>
          <AppButton label="Materiales del grupo" onPress={() => router.push('/materiales')} />
          <AppButton
            label="Finalizar sesión"
            onPress={() => setShowFinish(true)}
            variant="secondary"
          />
        </ActionRow>
      </Card>

      <AppModal
        footer={
          <ActionRow>
            <AppButton
              label="Ver materiales del grupo"
              onPress={() => {
                setSelectedMemberId(null);
                router.push('/materiales');
              }}
            />
            <AppButton label="Cerrar" onPress={() => setSelectedMemberId(null)} variant="secondary" />
          </ActionRow>
        }
        onClose={() => setSelectedMemberId(null)}
        title={selectedMember?.isCurrentUser ? 'Mi perfil' : `Estudiante ${selectedMember?.alias ?? ''}`}
        visible={Boolean(selectedMember)}>
        <View style={styles.helpPanel}>
          <Text style={styles.helpLabel}>Puede ayudar con</Text>
          <Text style={styles.helpValue}>{selectedMember?.canHelpWith}</Text>
        </View>
      </AppModal>

      <AppModal
        footer={
          <ActionRow>
            <AppButton label="Sí, finalizar" onPress={finishSession} />
            <AppButton label="Cerrar" onPress={() => setShowFinish(false)} variant="secondary" />
          </ActionRow>
        }
        onClose={() => setShowFinish(false)}
        title="¿Finalizar la sesión?"
        visible={showFinish}>
        <BodyText>Saldrás del grupo de estudio de la mesa 6.</BodyText>
      </AppModal>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  meetingPanel: {
    backgroundColor: '#F0F5ED',
    borderRadius: Radius.md,
    gap: 5,
    padding: Spacing.md,
  },
  meetingPlace: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 18,
    fontWeight: '900',
  },
  meetingTime: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 15 },
  membersSection: { gap: Spacing.md },
  sectionTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 20,
    fontWeight: '800',
  },
  memberGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  memberButton: {
    alignItems: 'center',
    backgroundColor: Colors.warmWhite,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.sm,
    flexGrow: 1,
    minWidth: 82,
    padding: Spacing.sm,
  },
  memberPressed: { backgroundColor: Colors.sage },
  avatar: {
    alignItems: 'center',
    backgroundColor: Colors.ink,
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  avatarCurrent: { backgroundColor: Colors.primary },
  avatarText: { color: Colors.white, fontFamily: Fonts?.sans, fontSize: 13, fontWeight: '800' },
  memberAlias: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 14, fontWeight: '800' },
  helpPanel: {
    backgroundColor: Colors.sage,
    borderRadius: Radius.md,
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  helpLabel: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 15, fontWeight: '800' },
  helpValue: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 18 },
});
