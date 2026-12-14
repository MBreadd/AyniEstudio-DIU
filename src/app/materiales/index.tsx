import { router, useIsFocused } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import {
  ActionRow,
  AppButton,
  AppModal,
  BodyText,
  Card,
  Divider,
  Eyebrow,
  NoticeBanner,
  ScreenTitle,
} from '@/components/ayni/ui';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { STUDENTS } from '@/data/mock-data';
import { getResourceUrl } from '@/domain/resource-url';
import type { StudyResource } from '@/domain/types';

export default function MaterialsScreen() {
  const { state, dispatch } = useDemo();
  const isFocused = useIsFocused();
  const [selectedGuide, setSelectedGuide] = useState<StudyResource | null>(null);
  const [linkError, setLinkError] = useState<string | null>(null);
  const canView = state.session.status === 'active';

  useEffect(() => {
    if (!isFocused) return;
    if (state.session.status !== 'active') {
      router.replace(state.registration ? '/mapa' : '/registro');
    }
  }, [isFocused, state.registration, state.session.status]);

  if (!canView) return null;

  async function openResource(resource: StudyResource) {
    const url = getResourceUrl(resource.url);
    if (!url) {
      setLinkError('El recurso no tiene un enlace válido.');
      return;
    }
    setLinkError(null);
    try {
      await Linking.openURL(url);
    } catch {
      setLinkError('No se pudo abrir el enlace. Comprueba que siga disponible.');
    }
  }

  return (
    <AppShell step={4}>
      <AppButton label="← Sesión activa" onPress={() => router.replace('/sesion')} variant="ghost" />
      {state.notice ? (
        <NoticeBanner onDismiss={() => dispatch({ type: 'CLEAR_NOTICE' })} tone="success">
          {state.notice}
        </NoticeBanner>
      ) : null}
      {linkError ? (
        <NoticeBanner onDismiss={() => setLinkError(null)} tone="danger">
          {linkError}
        </NoticeBanner>
      ) : null}
      <Card>
        <Eyebrow>S07 · Repositorio</Eyebrow>
        <ScreenTitle>Materiales del grupo</ScreenTitle>
        <BodyText muted>Recursos compartidos entre los integrantes de esta sesión.</BodyText>
        <AppButton label="+ Añadir recurso" onPress={() => router.push('/materiales/nuevo')} />

        <Text style={styles.sectionTitle}>Recursos ({state.resources.length})</Text>
        {state.resources.length === 0 ? (
          <BodyText muted>El grupo aún no ha compartido materiales.</BodyText>
        ) : <View style={styles.resourceList}>
          {state.resources.map((resource, index) => {
            const owner = resource.sharedBy === 'me' ? 'ti' : STUDENTS[resource.sharedBy].alias;
            return (
              <View key={resource.id} style={styles.resourceItem}>
                <Text style={styles.resourceTitle}>{resource.title}</Text>
                <Text style={styles.resourceMeta}>
                  {resource.topic} · Compartido por {owner}
                </Text>
                <ActionRow>
                  {resource.kind === 'guide' ? (
                    <AppButton
                      label="Leer guía"
                      onPress={() => setSelectedGuide(resource)}
                      variant="ghost"
                    />
                  ) : (
                    <AppButton
                      label="Abrir recurso ↗"
                      onPress={() => void openResource(resource)}
                      variant="ghost"
                    />
                  )}
                </ActionRow>
                {index < state.resources.length - 1 ? <Divider /> : null}
              </View>
            );
          })}
        </View>}
      </Card>

      <AppModal
        footer={<AppButton label="Cerrar" onPress={() => setSelectedGuide(null)} variant="secondary" />}
        onClose={() => setSelectedGuide(null)}
        title={selectedGuide?.title ?? 'Guía'}
        visible={Boolean(selectedGuide)}>
        {selectedGuide?.content?.map((paragraph) => (
          <BodyText key={paragraph}>{paragraph}</BodyText>
        ))}
      </AppModal>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 21,
    fontWeight: '800',
  },
  resourceList: {
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  resourceItem: { gap: Spacing.sm, padding: Spacing.lg },
  resourceTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 18,
    fontWeight: '800',
  },
  resourceMeta: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 14, lineHeight: 20 },
});
