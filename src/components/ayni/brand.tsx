import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { usePresentationMode } from '@/context/presentation-context';

export function BookMark({ compact = false }: { compact?: boolean }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.book, compact && styles.bookCompact]}>
      <View style={[styles.page, styles.pageLeft]} />
      <View style={[styles.page, styles.pageRight]} />
      <View style={styles.bookSpine} />
      <View style={styles.goldLine} />
    </View>
  );
}

export function BrandHeader() {
  const { width } = useWindowDimensions();
  const isPresentation = usePresentationMode();
  const compact = isPresentation || width < 480;

  return (
    <View style={styles.header}>
      <View accessibilityRole="header" accessibilityLabel="AyniEstudio" style={styles.brandRow}>
        <BookMark compact={compact} />
        <Text numberOfLines={1} style={[styles.wordmark, compact && styles.wordmarkCompact]}>
          AyniEstudio
        </Text>
      </View>
      <View style={styles.locationPill}>
        <Text numberOfLines={1} style={styles.locationText}>
          {compact ? 'Biblioteca' : 'Biblioteca Central'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    width: '100%',
  },
  brandRow: {
    alignItems: 'center',
    flexShrink: 1,
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  wordmark: {
    color: Colors.ink,
    fontFamily: Fonts?.serif,
    fontSize: 24,
    fontWeight: '700',
    flexShrink: 1,
  },
  wordmarkCompact: { fontSize: 20 },
  locationPill: {
    backgroundColor: Colors.sage,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    flexShrink: 1,
  },
  locationText: {
    color: Colors.primary,
    fontFamily: Fonts?.sans,
    fontSize: 12,
    fontWeight: '700',
  },
  book: {
    height: 26,
    position: 'relative',
    width: 34,
  },
  bookCompact: {
    transform: [{ scale: 0.86 }],
  },
  page: {
    borderColor: Colors.primary,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    borderWidth: 2,
    height: 19,
    position: 'absolute',
    top: 1,
    width: 16,
  },
  pageLeft: {
    borderBottomLeftRadius: 8,
    left: 1,
    transform: [{ rotate: '-5deg' }],
  },
  pageRight: {
    borderBottomRightRadius: 8,
    right: 1,
    transform: [{ rotate: '5deg' }],
  },
  bookSpine: {
    backgroundColor: Colors.primary,
    height: 17,
    left: 16,
    position: 'absolute',
    top: 4,
    width: 2,
  },
  goldLine: {
    backgroundColor: '#D79A28',
    borderRadius: Radius.pill,
    bottom: 1,
    height: 3,
    left: 3,
    position: 'absolute',
    width: 28,
  },
});
