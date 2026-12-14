import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

export function LibraryMap({
  hasMatch,
  onOpenProfile,
}: {
  hasMatch: boolean;
  onOpenProfile: () => void;
}) {
  return (
    <View accessibilityLabel="Mapa de zonas de la Biblioteca Central" style={styles.map}>
      <Zone label="Zona A" />
      <Zone label="Zona B" hasMatch={hasMatch} onOpenProfile={onOpenProfile} />
    </View>
  );
}

function Zone({
  label,
  hasMatch = false,
  onOpenProfile,
}: {
  label: string;
  hasMatch?: boolean;
  onOpenProfile?: () => void;
}) {
  return (
    <View style={styles.zone}>
      <Text style={styles.zoneTitle}>{label}</Text>
      <Table />
      {hasMatch && onOpenProfile ? (
        <Pressable
          accessibilityHint="Abre los datos académicos y la disponibilidad de A12"
          accessibilityLabel="A12, ver perfil"
          accessibilityRole="button"
          onPress={onOpenProfile}
          style={({ pressed }) => [styles.marker, pressed && styles.markerPressed]}>
          <View style={styles.markerTopRow}>
            <View style={styles.markerStatus} />
            <Text style={styles.markerAlias}>A12</Text>
          </View>
          <Text style={styles.markerText}>Ver perfil →</Text>
        </Pressable>
      ) : (
        <Table />
      )}
      <Table />
    </View>
  );
}

function Table() {
  return <View accessibilityElementsHidden style={styles.table} />;
}

const styles = StyleSheet.create({
  map: {
    backgroundColor: '#EAF1E7',
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.sm,
  },
  zone: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 254, 250, 0.72)',
    borderColor: Colors.border,
    borderRadius: Radius.sm,
    borderStyle: 'dashed',
    borderWidth: 1,
    flex: 1,
    gap: Spacing.sm,
    minHeight: 184,
    padding: Spacing.sm,
  },
  zoneTitle: {
    alignSelf: 'flex-start',
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 12,
    fontWeight: '900',
  },
  table: {
    backgroundColor: Colors.sand,
    borderColor: Colors.sandBorder,
    borderRadius: 6,
    borderWidth: 1,
    height: 20,
    maxWidth: 110,
    width: '78%',
  },
  marker: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    gap: 2,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: Spacing.sm,
    width: '100%',
  },
  markerPressed: { opacity: 0.82 },
  markerTopRow: { alignItems: 'center', flexDirection: 'row', gap: 5 },
  markerStatus: { backgroundColor: '#8FD0A4', borderRadius: 3, height: 6, width: 6 },
  markerAlias: { color: Colors.white, fontFamily: Fonts?.sans, fontSize: 13, fontWeight: '900' },
  markerText: {
    color: '#DCEBE6',
    fontFamily: Fonts?.sans,
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
});
