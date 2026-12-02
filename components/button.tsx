import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { fontWeight, radius, spacing, useTheme, type ColorName } from '@/theme';

import { AppText, type TextVariant } from './app_text';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
  /** Layout tweaks only (margins etc.), not colours */
  style?: StyleProp<ViewStyle>;
};

// ── Each variant picks token NAMES. useTheme() turns them into colours. ──
type Fill = ColorName | 'transparent';

const variantColors: Record<ButtonVariant, { background: Fill; border: Fill; text: ColorName }> = {
  primary:   { background: 'primary',     border: 'primary',     text: 'onPrimary' },
  secondary: { background: 'transparent', border: 'primary',     text: 'primary' },
  ghost:     { background: 'transparent', border: 'transparent', text: 'primary' },
  danger:    { background: 'danger',      border: 'danger',      text: 'onPrimary' },
};

// Spacing never changes between light and dark, so the tokens can be used directly
const sizeStyles: Record<ButtonSize, { container: ViewStyle; text: TextVariant }> = {
  small:  { container: { paddingVertical: spacing.xs, paddingHorizontal: spacing.md, minHeight: 36 }, text: 'caption' },
  medium: { container: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, minHeight: 44 }, text: 'body' },
  large:  { container: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl, minHeight: 52 }, text: 'heading' },
};

export function Button({
  title,
  variant = 'primary',
  size = 'medium',
  icon,
  fullWidth = false,
  loading = false,
  disabled = false,
  style,
  ...rest
}: ButtonProps) {
  const { colors } = useTheme();
  const palette = variantColors[variant];
  const fill = (c: Fill) => (c === 'transparent' ? 'transparent' : colors[c]);
  const isDisabled = !!disabled || loading;

  return (
    <Pressable
      {...rest}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      hitSlop={size === 'small' ? 4 : undefined} // 36 + 4 + 4 = 44pt touch area
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size].container,
        { backgroundColor: fill(palette.background), borderColor: fill(palette.border) },
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={colors[palette.text]} /> : icon}
      <AppText variant={sizeStyles[size].text} color={palette.text} style={styles.label}>
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm, // space between icon and text
    borderWidth: 1, // every variant has a border (some transparent), so all are the same height
    borderRadius: radius.md,
  },
  fullWidth: { alignSelf: 'stretch' },
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.45 },
  label: { fontWeight: fontWeight.bold },
});