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
          <Text style={styles.markerText}>A12 · Ver perfil</Text>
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
    backgroundColor: Colors.sage,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.md,
  },
  zone: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 254, 250, 0.6)',
    borderColor: Colors.border,
    borderRadius: Radius.sm,
    borderStyle: 'dashed',
    borderWidth: 1,
    flex: 1,
    gap: Spacing.md,
    minHeight: 230,
    padding: Spacing.md,
  },
  zoneTitle: {
    alignSelf: 'flex-start',
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    fontWeight: '800',
  },
  table: {
    backgroundColor: Colors.sand,
    borderColor: Colors.sandBorder,
    borderRadius: 7,
    borderWidth: 1,
    height: 25,
    maxWidth: 110,
    width: '78%',
  },
  marker: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    justifyContent: 'center',
    minHeight: 56,
    paddingHorizontal: Spacing.sm,
    width: '100%',
  },
  markerPressed: { opacity: 0.82 },
  markerText: {
    color: Colors.white,
    fontFamily: Fonts?.sans,
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },
});
