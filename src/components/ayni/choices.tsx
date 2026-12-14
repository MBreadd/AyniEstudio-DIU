import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import type { ParticipationRole } from '@/domain/types';

export const ROLE_LABELS: Record<ParticipationRole, string> = {
  help: 'Necesito ayuda',
  support: 'Puedo apoyar',
};

interface Option<T> {
  value: T;
  label: string;
  hint?: string;
}

export function RoleChoices({ value, onChange }: {
  value: ParticipationRole;
  onChange: (role: ParticipationRole) => void;
}) {
  return (
    <Choices<ParticipationRole>
      label="¿Cómo quieres participar?"
      onChange={onChange}
      options={[
        { value: 'help', label: ROLE_LABELS.help, hint: 'Tengo una duda sobre el tema.' },
        { value: 'support', label: ROLE_LABELS.support, hint: 'Puedo explicar el tema.' },
      ]}
      value={value}
    />
  );
}

export function Choices<T extends string | number>({ label, options, value, onChange }: {
  label: string;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View accessibilityLabel={label} accessibilityRole="radiogroup" style={styles.options}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Pressable
              accessibilityHint={option.hint}
              accessibilityLabel={option.label}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              key={option.value}
              onPress={() => onChange(option.value)}
              style={[styles.option, option.hint && styles.detailedOption, selected && styles.selected]}>
              <Text style={[styles.optionLabel, selected && styles.selectedLabel]}>{option.label}</Text>
              {option.hint && <Text style={styles.hint}>{option.hint}</Text>}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.sm },
  label: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 14, fontWeight: '800' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  option: {
    backgroundColor: Colors.warmWhite,
    borderColor: Colors.border,
    borderRadius: Radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  detailedOption: { flexBasis: 120, flexGrow: 1, gap: Spacing.xs },
  selected: { backgroundColor: Colors.sage, borderColor: Colors.primary },
  optionLabel: { color: Colors.ink, fontFamily: Fonts?.sans, fontSize: 13, fontWeight: '700' },
  selectedLabel: { color: Colors.primary, fontWeight: '900' },
  hint: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 12, lineHeight: 17 },
});
