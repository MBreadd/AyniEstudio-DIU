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

  return (
    <AppShell maxWidth={Layout.formMax} step={1}>
      <Card>
        <LibraryIllustration />
        <Eyebrow>Biblioteca Central</Eyebrow>
        <ScreenTitle>Estudia en compañía</ScreenTitle>
        <BodyText>
          Encuentra a alguien cerca que esté repasando tu tema y coordina una sesión sin interrumpir
          el ambiente de estudio.
        </BodyText>
        <View style={styles.benefits}>
          {['Solicitud silenciosa', 'Alias académicos', 'Sesiones temporales'].map((benefit) => (
            <View key={benefit} style={styles.benefit}>
              <View style={styles.dot} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>
        <AppButton
          accessibilityHint="Abre el registro académico"
          fullWidth
          label={state.registration ? 'Revisar curso y tema →' : 'Elegir curso y tema →'}
          onPress={() => router.push('/registro')}
        />
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  benefits: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  benefit: {
    alignItems: 'center',
    backgroundColor: Colors.sage,
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  dot: { backgroundColor: Colors.primary, borderRadius: 4, height: 7, width: 7 },
  benefitText: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 12,
    fontWeight: '700',
  },
});
