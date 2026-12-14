import {
  forwardRef,
  type ComponentRef,
  type PropsWithChildren,
  type ReactNode,
} from 'react';
import {
  Modal,
  Pressable,
  type PressableProps,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
  type ViewStyle,
} from 'react-native';

import { Colors, Fonts, Radius, Shadows, Spacing } from '@/constants/theme';
import { usePresentationMode } from '@/context/presentation-context';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface AppButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

export function AppButton({
  label,
  variant = 'primary',
  fullWidth = false,
  disabled,
  ...props
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        styles[`button_${variant}`],
        fullWidth && styles.fullWidth,
        pressed && !disabled && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}
      {...props}>
      <Text style={[styles.buttonLabel, styles[`buttonLabel_${variant}`]]}>{label}</Text>
    </Pressable>
  );
}

export function Card({
  children,
  style,
}: PropsWithChildren<{ style?: ViewStyle | ViewStyle[] }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Eyebrow({ children }: PropsWithChildren) {
  return <Text style={styles.eyebrow}>{children}</Text>;
}

export function ScreenTitle({ children }: PropsWithChildren) {
  return <Text style={styles.screenTitle}>{children}</Text>;
}

export function BodyText({ children, muted = false }: PropsWithChildren<{ muted?: boolean }>) {
  return <Text style={[styles.body, muted && styles.muted]}>{children}</Text>;
}

interface InputFieldProps extends TextInputProps {
  label: string;
  helper?: string;
  error?: string;
}

export const InputField = forwardRef<ComponentRef<typeof TextInput>, InputFieldProps>(function InputField(
  { label, helper, error, style, ...props },
  ref,
) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#82918D"
        ref={ref}
        selectionColor={Colors.primary}
        style={[styles.input, error && styles.inputError, style]}
        {...props}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {!error && helper ? <Text style={styles.helper}>{helper}</Text> : null}
    </View>
  );
});

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export function Tag({ children }: PropsWithChildren) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagText}>{children}</Text>
    </View>
  );
}

export function NoticeBanner({
  children,
  onDismiss,
  tone = 'attention',
}: PropsWithChildren<{ onDismiss?: () => void; tone?: 'attention' | 'success' | 'danger' }>) {
  return (
    <View
      accessibilityLiveRegion="polite"
      style={[styles.notice, styles[`notice_${tone}`]]}>
      <Text style={styles.noticeText}>{children}</Text>
      {onDismiss ? (
        <Pressable
          accessibilityLabel="Cerrar aviso"
          accessibilityRole="button"
          hitSlop={8}
          onPress={onDismiss}>
          <Text style={styles.noticeClose}>×</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function ActionRow({ children }: PropsWithChildren) {
  return <View style={styles.actionRow}>{children}</View>;
}

export function Divider() {
  return <View style={styles.divider} />;
}

export function AppModal({
  visible,
  title,
  children,
  onClose,
  footer,
}: PropsWithChildren<{
  visible: boolean;
  title: string;
  onClose: () => void;
  footer?: ReactNode;
}>) {
  const isPresentation = usePresentationMode();

  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
      transparent
      visible={visible}>
      <View
        accessibilityViewIsModal
        style={[styles.modalOverlay, isPresentation && styles.modalOverlayPresentation]}>
        <View style={[styles.modalCard, isPresentation && styles.modalCardPresentation]}>
          <View style={styles.modalHeader}>
            <Text accessibilityRole="header" style={styles.modalTitle}>
              {title}
            </Text>
            <Pressable
              accessibilityLabel="Cerrar ventana"
              accessibilityRole="button"
              hitSlop={10}
              onPress={onClose}>
              <Text style={styles.modalClose}>×</Text>
            </Pressable>
          </View>
          <View style={styles.modalBody}>{children}</View>
          {footer ? <View style={styles.modalFooter}>{footer}</View> : null}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: Radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 46,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
  },
  button_primary: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  button_secondary: { backgroundColor: Colors.white, borderColor: Colors.border },
  button_danger: { backgroundColor: Colors.dangerSoft, borderColor: '#E0A8A3' },
  button_ghost: { backgroundColor: 'transparent', borderColor: 'transparent' },
  buttonPressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  buttonDisabled: { opacity: 0.5 },
  fullWidth: { alignSelf: 'stretch' },
  buttonLabel: {
    fontFamily: Fonts?.sans,
    fontSize: 14,
    fontWeight: '800',
    textAlign: 'center',
  },
  buttonLabel_primary: { color: Colors.white },
  buttonLabel_secondary: { color: Colors.primary },
  buttonLabel_danger: { color: Colors.danger },
  buttonLabel_ghost: { color: Colors.primary, textDecorationLine: 'underline' },
  card: {
    backgroundColor: Colors.warmWhite,
    borderColor: 'rgba(184, 203, 196, 0.72)',
    borderRadius: Radius.lg,
    borderWidth: 1,
    gap: Spacing.lg,
    minWidth: 0,
    padding: 20,
    width: '100%',
    ...(Shadows ?? {}),
  },
  eyebrow: {
    color: Colors.primary,
    fontFamily: Fonts?.sans,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  screenTitle: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 29,
    fontWeight: '900',
    lineHeight: 35,
    flexShrink: 1,
  },
  body: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    lineHeight: 22,
  },
  muted: { color: Colors.inkMuted },
  field: { gap: 7 },
  label: {
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 14,
    fontWeight: '700',
  },
  input: {
    backgroundColor: Colors.white,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderWidth: 1,
    color: Colors.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  inputError: { borderColor: Colors.danger },
  errorText: { color: Colors.danger, fontFamily: Fonts?.sans, fontSize: 12 },
  helper: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 12, lineHeight: 17 },
  infoRow: { flexDirection: 'row', gap: Spacing.md, justifyContent: 'space-between' },
  infoLabel: { color: Colors.inkMuted, fontFamily: Fonts?.sans, fontSize: 15 },
  infoValue: {
    color: Colors.ink,
    flexShrink: 1,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'right',
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.sage,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
  },
  tagText: { color: Colors.primary, fontFamily: Fonts?.sans, fontSize: 13, fontWeight: '700' },
  notice: {
    alignItems: 'flex-start',
    borderRadius: Radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: Spacing.md,
    justifyContent: 'space-between',
    padding: Spacing.lg,
  },
  notice_attention: { backgroundColor: Colors.amber, borderColor: Colors.amberBorder },
  notice_success: { backgroundColor: Colors.sage, borderColor: Colors.primary },
  notice_danger: { backgroundColor: Colors.dangerSoft, borderColor: '#E0A8A3' },
  noticeText: {
    color: Colors.ink,
    flex: 1,
    fontFamily: Fonts?.sans,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
  },
  noticeClose: { color: Colors.ink, fontSize: 22, fontWeight: '700', lineHeight: 22 },
  actionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  divider: { backgroundColor: Colors.border, height: StyleSheet.hairlineWidth, width: '100%' },
  modalOverlay: {
    alignItems: 'center',
    backgroundColor: Colors.overlay,
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalOverlayPresentation: { backgroundColor: 'rgba(6, 27, 23, 0.72)' },
  modalCard: {
    backgroundColor: Colors.warmWhite,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    borderWidth: 1,
    maxWidth: 520,
    padding: Spacing.xl,
    width: '100%',
    ...(Shadows ?? {}),
  },
  modalCardPresentation: { maxWidth: 360, padding: 20 },
  modalHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: Spacing.lg,
    justifyContent: 'space-between',
  },
  modalTitle: {
    color: Colors.ink,
    flex: 1,
    fontFamily: Fonts?.sans,
    fontSize: 22,
    fontWeight: '900',
  },
  modalClose: { color: Colors.ink, fontSize: 28, lineHeight: 28 },
  modalBody: { gap: Spacing.lg, paddingVertical: Spacing.xl },
  modalFooter: { gap: Spacing.md },
});
