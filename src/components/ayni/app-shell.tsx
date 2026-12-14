import { router, usePathname } from 'expo-router';
import { type PropsWithChildren, useEffect, useRef } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandHeader } from '@/components/ayni/brand';
import { NoticeBanner } from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';

const STEPS = ['Registro', 'Búsqueda', 'Sesión', 'Materiales'] as const;

export function AppShell({
  step,
  children,
  maxWidth = Layout.contentMax,
}: PropsWithChildren<{ step: 1 | 2 | 3 | 4; maxWidth?: number }>) {
  const { storageWarning, clearStorageWarning, resetDemo } = useDemo();
  const pathname = usePathname();
  const scrollRef = useRef<ScrollViewInstance>(null);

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

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={[styles.content, { maxWidth }]}>
          <BrandHeader />
          <ProgressSteps activeStep={step} />
          {storageWarning ? (
            <NoticeBanner onDismiss={clearStorageWarning} tone="danger">
              {storageWarning}
            </NoticeBanner>
          ) : null}
          <View style={styles.main}>{children}</View>
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => void handleReset()}
            style={styles.resetButton}>
            <Text style={styles.resetText}>Reiniciar demo</Text>
          </Pressable>
          <Text style={styles.footer}>Prototipo académico · Datos simulados en este dispositivo</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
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
            <View style={[styles.stepCircle, (active || complete) && styles.stepCircleActive]}>
              <Text style={[styles.stepNumber, (active || complete) && styles.stepNumberActive]}>
                {number}
              </Text>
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
  safeArea: { backgroundColor: Colors.cream, flex: 1 },
  scrollContent: { alignItems: 'center', flexGrow: 1, paddingBottom: Spacing.xxl },
  content: {
    alignSelf: 'center',
    minWidth: 0,
    paddingHorizontal: Spacing.lg,
    width: '100%',
  },
  steps: {
    borderBottomColor: Colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    paddingVertical: Spacing.md,
  },
  stepItem: { alignItems: 'center', flex: 1, gap: 5, minWidth: 0 },
  stepCircle: {
    alignItems: 'center',
    backgroundColor: Colors.warmWhite,
    borderColor: Colors.border,
    borderRadius: 12,
    borderWidth: 1,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  stepCircleActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  stepNumber: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 11, fontWeight: '700' },
  stepNumberActive: { color: Colors.white },
  stepLabel: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 11,
  },
  stepLabelActive: { color: Colors.primary, fontWeight: '800' },
  main: { gap: Spacing.lg, paddingVertical: Spacing.xl },
  resetButton: { alignSelf: 'center', padding: Spacing.sm },
  resetText: {
    color: Colors.primary,
    fontFamily: Fonts?.sans,
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  footer: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 12,
    paddingBottom: Spacing.lg,
    textAlign: 'center',
  },
});
