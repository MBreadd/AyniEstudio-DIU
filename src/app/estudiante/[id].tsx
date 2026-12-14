import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { StudyRequestActions } from '@/components/ayni/study-request';
import {
  AppButton,
  BodyText,
  Card,
  Eyebrow,
  InfoRow,
  ScreenTitle,
} from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { SIMPLEX_GROUP, STUDENTS } from '@/data/mock-data';

export async function generateStaticParams(): Promise<Record<string, string>[]> {
  return [{ id: 'a12' }];
}

export default function StudentProfileScreen() {
  const params = useLocalSearchParams<{ id: string | string[] }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { state } = useDemo();
  const profile = STUDENTS.a12;

  if (id !== profile.id) {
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

  const pending = state.request.status === 'pending' && state.request.groupId === SIMPLEX_GROUP.id;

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

        <StudyRequestActions group={SIMPLEX_GROUP} />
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
});
