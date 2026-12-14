import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BookMark } from '@/components/ayni/brand';
import { Colors, Fonts, Radius, Shadows, Spacing } from '@/constants/theme';
import type { PresentationGuideContent } from '@/domain/presentation';

const PHASES = ['Registro', 'Búsqueda', 'Sesión', 'Materiales'] as const;

export function PresentationIntro() {
  return (
    <View style={styles.intro}>
      <View style={styles.brandRow}>
        <View style={styles.brandIcon}>
          <BookMark compact />
        </View>
        <Text style={styles.wordmark}>AyniEstudio</Text>
      </View>

      <View style={styles.demoPill}>
        <View style={styles.liveDot} />
        <Text style={styles.demoPillText}>Demo interactiva</Text>
      </View>

      <Text style={styles.introTitle}>Estudiar acompañado debería ser así de simple.</Text>
      <Text style={styles.introBody}>
        Encuentra coincidencias dentro de la biblioteca, coordina una sesión y comparte materiales
        sin exponer datos personales.
      </Text>

      <View style={styles.valueList}>
        <ValueItem label="Solicitud silenciosa" />
        <ValueItem label="Privacidad progresiva" />
        <ValueItem label="Microgrupos temporales" />
      </View>

      <Text style={styles.introFootnote}>Prototipo académico · Datos simulados</Text>
    </View>
  );
}

function ValueItem({ label }: { label: string }) {
  return (
    <View style={styles.valueItem}>
      <View style={styles.checkCircle}>
        <Text style={styles.check}>✓</Text>
      </View>
      <Text style={styles.valueText}>{label}</Text>
    </View>
  );
}

export function PresentationGuide({
  content,
  onReset,
}: {
  content: PresentationGuideContent;
  onReset: () => void;
}) {
  return (
    <View style={styles.guideCard}>
      <View style={styles.guideTopRow}>
        <Text style={styles.guideLabel}>GUÍA DE LA DEMO</Text>
        <Text style={styles.guideCount}>{content.phase}/4</Text>
      </View>

      <View accessibilityLabel={`Fase ${content.phase} de 4`} style={styles.progressTrack}>
        {PHASES.map((phase, index) => (
          <View
            key={phase}
            style={[styles.progressSegment, index + 1 <= content.phase && styles.progressSegmentActive]}
          />
        ))}
      </View>

      <Text style={styles.guideEyebrow}>{content.eyebrow}</Text>
      <Text style={styles.guideTitle}>{content.title}</Text>
      <Text style={styles.guideBody}>{content.description}</Text>

      <View style={styles.taskList}>
        {content.tasks.map((task, index) => (
          <View key={task} style={styles.taskRow}>
            <View style={styles.taskNumber}>
              <Text style={styles.taskNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.taskText}>{task}</Text>
          </View>
        ))}
      </View>

      <View style={styles.tipBox}>
        <Text style={styles.tipLabel}>TIP PARA EXPONER</Text>
        <Text style={styles.tipText}>{content.tip}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onReset}
        style={({ pressed }) => [styles.resetButton, pressed && styles.resetButtonPressed]}>
        <Text style={styles.resetButtonText}>↻ Reiniciar recorrido</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: { gap: Spacing.lg },
  brandRow: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  brandIcon: {
    alignItems: 'center',
    backgroundColor: Colors.cream,
    borderRadius: Radius.md,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  wordmark: {
    color: Colors.white,
    fontFamily: Fonts?.serif,
    fontSize: 27,
    fontWeight: '700',
  },
  demoPill: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(226, 237, 221, 0.13)',
    borderColor: 'rgba(226, 237, 221, 0.22)',
    borderRadius: Radius.pill,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
  },
  liveDot: { backgroundColor: '#82C99A', borderRadius: 4, height: 8, width: 8 },
  demoPillText: { color: '#E9F4E5', fontFamily: Fonts?.sans, fontSize: 12, fontWeight: '700' },
  introTitle: {
    color: Colors.white,
    fontFamily: Fonts?.serif,
    fontSize: 31,
    fontWeight: '700',
    lineHeight: 37,
  },
  introBody: {
    color: '#C9DDD7',
    fontFamily: Fonts?.sans,
    fontSize: 14,
    lineHeight: 22,
  },
  valueList: { gap: Spacing.md },
  valueItem: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  checkCircle: {
    alignItems: 'center',
    backgroundColor: 'rgba(226, 237, 221, 0.14)',
    borderRadius: 12,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  check: { color: '#A8D2B0', fontSize: 13, fontWeight: '900' },
  valueText: { color: '#F4F7F2', fontFamily: Fonts?.sans, fontSize: 14, fontWeight: '600' },
  introFootnote: { color: '#8FB0A8', fontFamily: Fonts?.sans, fontSize: 11, marginTop: Spacing.sm },
  guideCard: {
    backgroundColor: 'rgba(255, 254, 250, 0.98)',
    borderColor: 'rgba(255, 255, 255, 0.22)',
    borderRadius: Radius.lg,
    borderWidth: 1,
    gap: Spacing.md,
    padding: Spacing.xl,
    ...(Shadows ?? {}),
  },
  guideTopRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  guideLabel: {
    color: Colors.inkMuted,
    fontFamily: Fonts?.sans,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  guideCount: { color: Colors.primary, fontFamily: Fonts?.sans, fontSize: 12, fontWeight: '800' },
  progressTrack: { flexDirection: 'row', gap: 5 },
  progressSegment: { backgroundColor: '#DCE6E2', borderRadius: 2, flex: 1, height: 4 },
  progressSegmentActive: { backgroundColor: Colors.primary },
  guideEyebrow: {
    color: '#B77716',
    fontFamily: Fonts?.sans,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
    marginTop: Spacing.sm,
    textTransform: 'uppercase',
  },
  guideTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.serif,
    fontSize: 25,
    fontWeight: '700',
    lineHeight: 30,
  },
  guideBody: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 13, lineHeight: 20 },
  taskList: { gap: Spacing.md, paddingVertical: Spacing.xs },
  taskRow: { alignItems: 'flex-start', flexDirection: 'row', gap: Spacing.md },
  taskNumber: {
    alignItems: 'center',
    backgroundColor: Colors.sage,
    borderRadius: 11,
    height: 22,
    justifyContent: 'center',
    width: 22,
  },
  taskNumberText: { color: Colors.primary, fontFamily: Fonts?.sans, fontSize: 11, fontWeight: '900' },
  taskText: { color: Colors.ink, flex: 1, fontFamily: Fonts?.sans, fontSize: 13, lineHeight: 19 },
  tipBox: { backgroundColor: Colors.amber, borderRadius: Radius.sm, gap: 5, padding: Spacing.md },
  tipLabel: {
    color: '#95620E',
    fontFamily: Fonts?.sans,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  tipText: { color: '#624815', fontFamily: Fonts?.sans, fontSize: 12, lineHeight: 17 },
  resetButton: {
    alignItems: 'center',
    borderColor: Colors.border,
    borderRadius: Radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 42,
  },
  resetButtonPressed: { backgroundColor: Colors.sage },
  resetButtonText: { color: Colors.primary, fontFamily: Fonts?.sans, fontSize: 12, fontWeight: '800' },
});
