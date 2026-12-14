import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { RoleChoices } from '@/components/ayni/choices';
import { AppButton, BodyText, Card, NoticeBanner, ScreenTitle } from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';

export default function PreferencesScreen() {
  const { state, dispatch } = useDemo();
  const [preferences, setPreferences] = useState(state.preferences);
  const [saved, setSaved] = useState(false);

  return (
    <AppShell maxWidth={Layout.formMax} step={1}>
      <Card>
        <ScreenTitle>Preferencias</ScreenTitle>
        <BodyText muted>Tu alias es visible al explorar. Tu nombre y tu foto permanecen privados.</BodyText>
        <RoleChoices onChange={(role) => {
          setPreferences({ ...preferences, role });
          setSaved(false);
        }} value={preferences.role} />
        <View style={styles.switchRow}>
          <View style={styles.switchCopy}>
            <Text style={styles.switchTitle}>Aviso por vibración</Text>
            <BodyText muted>Preferencia para una futura versión móvil. La demo usa avisos visuales.</BodyText>
          </View>
          <Switch
            accessibilityLabel="Aviso por vibración"
            onValueChange={(vibration) => {
              setPreferences({ ...preferences, vibration });
              setSaved(false);
            }}
            trackColor={{ false: Colors.border, true: Colors.primary }}
            value={preferences.vibration}
          />
        </View>
        <AppButton label="Guardar preferencias" onPress={() => {
          dispatch({ type: 'SAVE_PREFERENCES', preferences });
          setSaved(true);
        }} />
        {saved && <NoticeBanner tone="success">Preferencias guardadas.</NoticeBanner>}
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  switchRow: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  switchCopy: { flex: 1, gap: Spacing.xs },
  switchTitle: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 14, fontWeight: '800' },
});
