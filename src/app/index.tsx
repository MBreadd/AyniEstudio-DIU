import { router } from 'expo-router';
import type { Metadata } from 'expo-router/server';
import { StyleSheet, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { LibraryIllustration } from '@/components/ayni/library-illustration';
import { AppButton, BodyText, Card, Eyebrow, ScreenTitle } from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';

export function generateMetadata(): Metadata {
  return {
    title: 'AyniEstudio · Estudia en compañía',
    description: 'Prototipo académico para coordinar microgrupos de estudio en la biblioteca.',
  };
}

export default function HomeScreen() {
  const { state } = useDemo();
  const hasRegistration = Boolean(state.registration);

  function startSearch() {
    if (!state.registration) {
      router.push('/registro');
      return;
    }

    router.push({ pathname: '/mapa', params: { start: '1' } });
  }

  return (
    <AppShell maxWidth={Layout.formMax} step={1}>
      <Card>
        <LibraryIllustration />
        <View style={styles.titleBlock}>
          <Eyebrow>Biblioteca Central</Eyebrow>
          <ScreenTitle>Encuentra tu grupo de estudio</ScreenTitle>
        </View>
        <BodyText>
          Conecta con alguien que esté repasando tu tema y coordina una sesión sin interrumpir el
          ambiente de la biblioteca.
        </BodyText>
        <View style={styles.benefits}>
          {['Alias privados', 'Coincidencias cercanas', 'Sesiones temporales'].map((benefit) => (
            <View key={benefit} style={styles.benefit}>
              <View style={styles.dot} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>

        <View style={styles.oneTapBox}>
          <View style={styles.oneTapIcon}>
            <Text style={styles.oneTapIconText}>1</Text>
          </View>
          <View style={styles.oneTapCopy}>
            <Text style={styles.oneTapTitle}>One Tap Request</Text>
            <Text style={styles.oneTapText}>
              {hasRegistration
                ? 'Reutiliza tus preferencias y busca otra coincidencia al instante.'
                : 'Configura tus preferencias una vez y luego busca con un solo toque.'}
            </Text>
          </View>
        </View>

        <AppButton
          accessibilityHint={hasRegistration ? 'Inicia una nueva búsqueda' : 'Abre el registro académico'}
          fullWidth
          label={hasRegistration ? 'Buscar en un toque →' : 'Iniciar búsqueda →'}
          onPress={startSearch}
        />
        {hasRegistration ? (
          <AppButton
            fullWidth
            label="Editar preferencias"
            onPress={() => router.push('/registro')}
            variant="secondary"
          />
        ) : null}
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  titleBlock: { gap: Spacing.sm },
  benefits: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  benefit: {
    alignItems: 'center',
    backgroundColor: Colors.sage,
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
  },
  dot: { backgroundColor: Colors.primary, borderRadius: 4, height: 7, width: 7 },
  benefitText: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 11,
    fontWeight: '700',
  },
  oneTapBox: {
    alignItems: 'center',
    backgroundColor: Colors.sage,
    borderRadius: Radius.md,
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.md,
  },
  oneTapIcon: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  oneTapIconText: { color: Colors.white, fontFamily: Fonts?.sans, fontSize: 17, fontWeight: '900' },
  oneTapCopy: { flex: 1, gap: 3 },
  oneTapTitle: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 13, fontWeight: '900' },
  oneTapText: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 11, lineHeight: 16 },
});
