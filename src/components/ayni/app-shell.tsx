import { router, usePathname } from 'expo-router';
import { type PropsWithChildren, useEffect, useRef } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandHeader } from '@/components/ayni/brand';
import { PresentationGuide, PresentationIntro } from '@/components/ayni/presentation-guide';
import { NoticeBanner } from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { usePresentationMode } from '@/context/presentation-context';
import { getPresentationGuide, type GuideVariant } from '@/domain/presentation';

const STEPS = ['Registro', 'Búsqueda', 'Sesión', 'Materiales'] as const;
const SECTIONS = [
  { href: '/', label: 'Inicio' },
  { href: '/mapa', label: 'Explorar' },
  { href: '/sesion', label: 'Mi sesión' },
  { href: '/preferencias', label: 'Preferencias' },
] as const;

export function AppShell({
  step,
  children,
  maxWidth = Layout.contentMax,
  guideVariant,
}: PropsWithChildren<{
  step: 1 | 2 | 3 | 4;
  maxWidth?: number;
  guideVariant?: GuideVariant;
}>) {
  const { height } = useWindowDimensions();
  const { state, storageWarning, clearStorageWarning, resetDemo } = useDemo();
  const isPresentation = usePresentationMode();
  const pathname = usePathname();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const phoneHeight = Math.min(Math.max(height - 40, 620), 840);
  const guide = getPresentationGuide(pathname, state, guideVariant);

  useEffect(() => {
    scrollRef.current?.scrollTo({ animated: false, y: 0 });

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.scrollTo({ behavior: 'auto', left: 0, top: 0 });
    }
  }, [pathname]);

  async function handleReset() {
    await resetDemo();
    router.replace('/');
  }

  const appViewport = (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.safeArea, isPresentation && styles.safeAreaPresentation]}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.content,
            { maxWidth: isPresentation ? undefined : maxWidth },
            isPresentation && styles.contentPresentation,
          ]}>
          <BrandHeader />
          <View accessibilityLabel="Navegación principal" style={styles.nav}>
            {SECTIONS.map(({ href, label }) => {
              const selected = pathname === href ||
                (href === '/mapa' && /^\/(estudiante|grupo|invitacion)(\/|$)/.test(pathname)) ||
                (href === '/sesion' && /^\/(materiales|finalizada)(\/|$)/.test(pathname));
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  key={href}
                  onPress={() => { if (pathname !== href) router.navigate(href); }}
                  style={[styles.navButton, selected && styles.navSelected]}>
                  <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>{label}</Text>
                </Pressable>
              );
            })}
          </View>
          <ProgressSteps activeStep={step} />
          {storageWarning ? (
            <NoticeBanner onDismiss={clearStorageWarning} tone="danger">
              {storageWarning}
            </NoticeBanner>
          ) : null}
          <View style={styles.main}>{children}</View>
          {isPresentation ? (
            <Text style={styles.phoneFooter}>AyniEstudio · Demo académica</Text>
          ) : (
            <>
              <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => void handleReset()}
                style={({ pressed }) => [styles.resetButton, pressed && styles.resetPressed]}>
                <Text style={styles.resetText}>↻ Reiniciar demo</Text>
              </Pressable>
              <Text style={styles.footer}>Prototipo académico · Datos simulados en este dispositivo</Text>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  if (!isPresentation) return appViewport;

  return (
    <View style={styles.presentationStage}>
      <View style={[styles.decorativeOrb, styles.orbTop]} />
      <View style={[styles.decorativeOrb, styles.orbBottom]} />
      <View style={styles.presentationContent}>
        <View style={styles.presentationSide}>
          <PresentationIntro />
        </View>

        <View style={[styles.phoneFrame, { height: phoneHeight, width: Layout.phoneWidth }]}>
          <View style={styles.phoneSpeaker} />
          <View style={styles.phoneScreen}>{appViewport}</View>
          <View style={styles.phoneHomeIndicator} />
        </View>

        <View style={styles.presentationSide}>
          <PresentationGuide content={guide} onReset={() => void handleReset()} />
        </View>
      </View>
    </View>
  );
}

export function ProgressSteps({ activeStep }: { activeStep: 1 | 2 | 3 | 4 }) {
  return (
    <View accessibilityLabel={`Paso ${activeStep} de 4: ${STEPS[activeStep - 1]}`} style={styles.steps}>
      {STEPS.map((label, index) => {
        const number = (index + 1) as 1 | 2 | 3 | 4;
        const active = number === activeStep;
        const complete = number < activeStep;
        return (
          <View key={label} style={styles.stepItem}>
            <View style={styles.stepLineWrap}>
              {index > 0 ? <View style={[styles.stepLine, complete && styles.stepLineActive]} /> : null}
              <View style={[styles.stepCircle, (active || complete) && styles.stepCircleActive]}>
                <Text style={[styles.stepNumber, (active || complete) && styles.stepNumberActive]}>
                  {complete ? '✓' : number}
                </Text>
              </View>
            </View>
            <Text numberOfLines={1} style={[styles.stepLabel, active && styles.stepLabelActive]}>
              {label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: Colors.canvas, flex: 1 },
  safeAreaPresentation: { backgroundColor: Colors.canvas },
  scrollContent: { alignItems: 'center', flexGrow: 1, paddingBottom: Spacing.xl },
  content: {
    alignSelf: 'center',
    minWidth: 0,
    paddingHorizontal: Spacing.lg,
    width: '100%',
  },
  contentPresentation: { paddingHorizontal: Spacing.md },
  nav: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs, marginBottom: Spacing.sm },
  navButton: { alignItems: 'center', justifyContent: 'center', minHeight: 44, flexGrow: 1, borderRadius: Radius.sm, paddingHorizontal: Spacing.sm },
  navSelected: { backgroundColor: Colors.primarySoft },
  navLabel: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 12, fontWeight: '700' },
  navLabelSelected: { color: Colors.primary, fontWeight: '900' },
  steps: {
    backgroundColor: 'rgba(226, 237, 221, 0.58)',
    borderRadius: Radius.md,
    flexDirection: 'row',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  stepItem: { alignItems: 'center', flex: 1, gap: 5, minWidth: 0 },
  stepLineWrap: { alignItems: 'center', justifyContent: 'center', width: '100%' },
  stepLine: {
    backgroundColor: Colors.border,
    height: 2,
    position: 'absolute',
    right: '50%',
    width: '100%',
  },
  stepLineActive: { backgroundColor: Colors.primary },
  stepCircle: {
    alignItems: 'center',
    backgroundColor: Colors.warmWhite,
    borderColor: Colors.border,
    borderRadius: 11,
    borderWidth: 1,
    height: 22,
    justifyContent: 'center',
    width: 22,
  },
  stepCircleActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  stepNumber: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 10, fontWeight: '800' },
  stepNumberActive: { color: Colors.white },
  stepLabel: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 10 },
  stepLabelActive: { color: Colors.primary, fontWeight: '900' },
  main: { gap: Spacing.lg, paddingVertical: Spacing.lg },
  resetButton: {
    alignSelf: 'center',
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  resetPressed: { backgroundColor: Colors.sage },
  resetText: { color: Colors.primary, fontFamily: Fonts?.sans, fontSize: 13, fontWeight: '800' },
  footer: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 11,
    paddingBottom: Spacing.lg,
    textAlign: 'center',
  },
  phoneFooter: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 10,
    paddingBottom: Spacing.sm,
    textAlign: 'center',
  },
  presentationStage: {
    alignItems: 'center',
    backgroundColor: '#0D3F38',
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  presentationContent: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    maxWidth: 1320,
    padding: 20,
    width: '100%',
    zIndex: 2,
  },
  presentationSide: { flex: 1, maxWidth: 280, minWidth: 0 },
  phoneFrame: {
    backgroundColor: '#102A26',
    borderColor: '#315A53',
    borderRadius: 42,
    borderWidth: 1,
    flexShrink: 0,
    gap: 6,
    paddingBottom: 8,
    paddingHorizontal: 8,
    paddingTop: 9,
    boxShadow: '0 24px 70px rgba(6, 26, 23, 0.5)',
  },
  phoneSpeaker: {
    alignSelf: 'center',
    backgroundColor: '#071C18',
    borderRadius: Radius.pill,
    height: 5,
    width: 62,
  },
  phoneScreen: {
    backgroundColor: Colors.canvas,
    borderRadius: 30,
    flex: 1,
    overflow: 'hidden',
  },
  phoneHomeIndicator: {
    alignSelf: 'center',
    backgroundColor: '#55736D',
    borderRadius: Radius.pill,
    height: 4,
    width: 86,
  },
  decorativeOrb: { borderRadius: 999, position: 'absolute' },
  orbTop: {
    backgroundColor: 'rgba(226, 237, 221, 0.07)',
    height: 520,
    right: -180,
    top: -250,
    width: 520,
  },
  orbBottom: {
    backgroundColor: 'rgba(233, 213, 165, 0.07)',
    bottom: -260,
    height: 560,
    left: -190,
    width: 560,
  },
});
