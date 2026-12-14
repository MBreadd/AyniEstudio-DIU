import { StyleSheet, View } from 'react-native';

import { Colors, Radius } from '@/constants/theme';

export function LibraryIllustration() {
  return (
    <View accessibilityLabel="Ilustración de la Biblioteca Central" style={styles.scene}>
      <View style={styles.sun} />
      <View style={[styles.tree, styles.treeLeft]} />
      <View style={[styles.tree, styles.treeRight]} />
      <View style={styles.roof} />
      <View style={styles.building}>
        <View style={styles.columns}>
          {[0, 1, 2, 3].map((column) => (
            <View key={column} style={styles.column} />
          ))}
        </View>
        <View style={styles.steps} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    backgroundColor: Colors.sage,
    borderRadius: Radius.lg,
    height: 128,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
  },
  sun: {
    backgroundColor: '#F3C35A',
    borderRadius: 18,
    height: 36,
    position: 'absolute',
    right: 25,
    top: 17,
    width: 36,
  },
  tree: {
    backgroundColor: '#8CB18B',
    borderRadius: 24,
    bottom: 18,
    height: 48,
    position: 'absolute',
    width: 48,
  },
  treeLeft: { left: 18 },
  treeRight: { right: 16 },
  roof: {
    borderBottomColor: Colors.primary,
    borderBottomWidth: 15,
    borderLeftColor: 'transparent',
    borderLeftWidth: 84,
    borderRightColor: 'transparent',
    borderRightWidth: 84,
    height: 0,
    left: '50%',
    marginLeft: -84,
    position: 'absolute',
    top: 37,
    width: 0,
  },
  building: {
    alignItems: 'center',
    backgroundColor: '#FFF4D9',
    bottom: 17,
    height: 62,
    left: '50%',
    marginLeft: -78,
    paddingHorizontal: 18,
    paddingTop: 12,
    position: 'absolute',
    width: 156,
  },
  columns: {
    flexDirection: 'row',
    gap: 13,
  },
  column: {
    backgroundColor: Colors.primary,
    height: 31,
    width: 14,
  },
  steps: {
    backgroundColor: Colors.primary,
    bottom: 4,
    height: 5,
    position: 'absolute',
    width: 140,
  },
});
