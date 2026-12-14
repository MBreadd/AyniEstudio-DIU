import '@/global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BookMark } from '@/components/ayni/brand';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import { DemoProvider, useDemo } from '@/context/demo-context';
import { PresentationModeProvider } from '@/context/presentation-context';

export default function RootLayout() {
  return (
    <PresentationModeProvider>
      <SafeAreaProvider>
        <DemoProvider>
          <AppNavigator />
        </DemoProvider>
      </SafeAreaProvider>
    </PresentationModeProvider>
  );
}

function AppNavigator() {
  const { isHydrated } = useDemo();

  if (!isHydrated) {
    return (
      <View accessibilityLabel="Preparando la demo" style={styles.loading}>
        <BookMark />
        <Text style={styles.loadingTitle}>AyniEstudio</Text>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          animation: 'fade',
          contentStyle: { backgroundColor: Colors.cream },
          headerShown: false,
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="registro" />
        <Stack.Screen name="mapa" />
        <Stack.Screen name="estudiante/[id]" />
        <Stack.Screen name="grupo/[id]" />
        <Stack.Screen name="preferencias" />
        <Stack.Screen name="invitacion" />
        <Stack.Screen name="sesion" />
        <Stack.Screen name="materiales/index" />
        <Stack.Screen name="materiales/nuevo" />
        <Stack.Screen name="finalizada" />
      </Stack>
    </>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    backgroundColor: Colors.cream,
    flex: 1,
    gap: Spacing.lg,
    justifyContent: 'center',
  },
  loadingTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.serif,
    fontSize: 30,
    fontWeight: '700',
  },
});
