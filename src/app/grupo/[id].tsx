import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { StudyRequestActions } from '@/components/ayni/study-request';
import { AppButton, Card, Eyebrow, InfoRow, ScreenTitle, Tag } from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Spacing } from '@/constants/theme';
import { findStudyGroup, GROUP_CAPACITY, LIBRARY_GROUPS, STUDENTS } from '@/data/mock-data';

export function generateStaticParams() {
  return LIBRARY_GROUPS.map(({ id }) => ({ id }));
}

export default function GroupScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const group = findStudyGroup(id);

  return (
    <AppShell maxWidth={Layout.formMax} step={2}>
      <AppButton label="← Mapa" onPress={() => router.navigate('/mapa')} variant="ghost" />
      <Card>
        <Eyebrow>Ficha de encuentro</Eyebrow>
        {group ? (
          <>
            <ScreenTitle>{group.topic}</ScreenTitle>
            <Tag>{group.occupied === GROUP_CAPACITY ? 'Grupo completo' : 'Con cupos disponibles'}</Tag>
            <InfoRow label="Curso" value={group.course} />
            <InfoRow label="Ubicación" value={`Piso ${group.floor}`} />
            <InfoRow label="Duración" value={`${group.minutes} min`} />
            <InfoRow label="Ocupación" value={`${group.occupied} de ${GROUP_CAPACITY}`} />
            <View style={styles.members}>
              {['a12', 'a08', 'a19'].slice(0, group.occupied).map((id, index) => (
                <Text key={id} style={styles.member}>
                  {STUDENTS[id as 'a12' | 'a08' | 'a19'].alias} · {index === 0 ? 'Puede apoyar' : 'Quiere practicar'}
                </Text>
              ))}
              {group.occupied === GROUP_CAPACITY && <Text style={styles.member}>A23 · Quiere practicar</Text>}
            </View>
            <StudyRequestActions group={group} />
          </>
        ) : <ScreenTitle>Grupo no disponible</ScreenTitle>}
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  members: { gap: Spacing.sm },
  member: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 13 },
});
