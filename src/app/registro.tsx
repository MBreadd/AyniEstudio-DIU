import { router } from 'expo-router';
import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppShell } from '@/components/ayni/app-shell';
import { ROLE_LABELS, RoleChoices } from '@/components/ayni/choices';
import {
  AppButton,
  BodyText,
  Card,
  Eyebrow,
  InfoRow,
  InputField,
  ScreenTitle,
} from '@/components/ayni/ui';
import { Colors, Fonts, Layout, Radius, Spacing } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { SCENARIO_REGISTRATION } from '@/data/mock-data';

const AVAILABILITY_OPTIONS = [15, 20, 25, 30, 45, 60] as const;

export default function RegistrationScreen() {
  const { state, dispatch } = useDemo();
  const initial = state.registration ?? SCENARIO_REGISTRATION;
  const [course, setCourse] = useState(initial.course);
  const [topic, setTopic] = useState(initial.topic);
  const [availabilityMinutes, setAvailabilityMinutes] = useState(initial.availabilityMinutes);
  const [canHelpWith, setCanHelpWith] = useState(initial.canHelpWith);
  const [role, setRole] = useState(state.preferences.role);
  const [courseError, setCourseError] = useState<string>();
  const topicRef = useRef<ComponentRef<typeof TextInput>>(null);

  function submit() {
    if (!course.trim()) {
      setCourseError('Escribe el nombre del curso.');
      return;
    }

    dispatch({
      type: 'SAVE_REGISTRATION',
      registration: { course, topic, availabilityMinutes, canHelpWith },
      role,
    });
    router.replace({ pathname: '/mapa', params: { start: '1' } });
  }

  return (
    <AppShell maxWidth={Layout.formMax} step={1}>
      <AppButton label="← Inicio" onPress={() => router.back()} variant="ghost" />
      <Card>
        <Eyebrow>S02 · Registro</Eyebrow>
        <ScreenTitle>¿Qué estás estudiando?</ScreenTitle>
        <BodyText muted>
          Usaremos estos datos para mostrar únicamente compañeros con una necesidad compatible.
        </BodyText>

        <InputField
          autoCapitalize="words"
          error={courseError}
          label="Curso"
          maxLength={100}
          onChangeText={(value) => {
            setCourse(value);
            setCourseError(undefined);
          }}
          returnKeyType="next"
          value={course}
        />
        <InputField
          autoCapitalize="sentences"
          label="Tema de estudio (opcional)"
          maxLength={100}
          onChangeText={setTopic}
          ref={topicRef}
          value={topic}
        />

        <RoleChoices onChange={setRole} value={role} />

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Mi disponibilidad</Text>
          <View accessibilityRole="radiogroup" style={styles.options}>
            {AVAILABILITY_OPTIONS.map((minutes) => {
              const selected = minutes === availabilityMinutes;
              return (
                <Pressable
                  accessibilityLabel={`${minutes} minutos`}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  key={minutes}
                  onPress={() => setAvailabilityMinutes(minutes)}
                  style={({ pressed }) => [
                    styles.option,
                    selected && styles.optionSelected,
                    pressed && styles.optionPressed,
                  ]}>
                  <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                    {minutes} min
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <InputField
          autoCapitalize="sentences"
          helper="Este dato solo será visible para los integrantes de una sesión aceptada."
          label="Puedo ayudar con (opcional)"
          maxLength={100}
          onChangeText={setCanHelpWith}
          value={canHelpWith}
        />

        <View style={styles.summary}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Resumen de tu registro</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => topicRef.current?.focus()}
              style={styles.editLink}>
              <Text style={styles.editLinkText}>Editar tema</Text>
            </Pressable>
          </View>
          <InfoRow label="Curso" value={course || 'Sin completar'} />
          <InfoRow label="Tema" value={topic || 'Sin indicar'} />
          <InfoRow label="Tu participación" value={ROLE_LABELS[role]} />
          <InfoRow label="Tu disponibilidad" value={`${availabilityMinutes} minutos`} />
        </View>

        <View style={styles.searchAction}>
          <Text style={styles.searchActionLabel}>ONE TAP REQUEST</Text>
          <Text style={styles.searchActionText}>Guarda tus preferencias y comienza la búsqueda.</Text>
        </View>
        <AppButton fullWidth label="Guardar e iniciar búsqueda →" onPress={submit} />
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  fieldGroup: { gap: 8 },
  label: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 14,
    fontWeight: '700',
  },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  option: {
    alignItems: 'center',
    backgroundColor: Colors.warmWhite,
    borderColor: Colors.border,
    borderRadius: Radius.pill,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 44,
    minWidth: 78,
    paddingHorizontal: Spacing.md,
  },
  optionSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  optionPressed: { opacity: 0.82 },
  optionText: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 14, fontWeight: '700' },
  optionTextSelected: { color: Colors.white },
  summary: {
    backgroundColor: '#F0F5ED',
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.md,
    padding: Spacing.md,
  },
  summaryHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.md,
    justifyContent: 'space-between',
  },
  summaryTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '800',
  },
  editLink: { padding: Spacing.sm },
  editLinkText: {
    color: Colors.primary,
    fontFamily: Fonts?.sans,
    fontSize: 13,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  searchAction: { gap: 3 },
  searchActionLabel: {
    color: Colors.primary,
    fontFamily: Fonts?.sans,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  searchActionText: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 12 },
});
