import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, TextInputInstance, View, type TextInputProps } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './app_text';

type TextFieldProps = TextInputProps & {
  label?: string;
  /** Shown in red under the field. Replaces helperText while present. */
  error?: string;
  helperText?: string;
  ref?: React.Ref<TextInputInstance>;
};

export function TextField({
  label,
  error,
  helperText,
  secureTextEntry = false,
  editable = true,
  multiline,
  ref,
  style,
  onFocus,
  onBlur,
  ...rest
}: TextFieldProps) {
  const { colors, fontSize, fontWeight, radius, spacing } = useTheme();
  const [isHidden, setIsHidden] = useState(secureTextEntry);
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error ? colors.danger : isFocused ? colors.primary : colors.borderStrong;
  const message = error ?? helperText;

  return (
    <View style={{ gap: spacing.xs }}>
      {(!!label || secureTextEntry) && (
        <View style={styles.row}>
          <AppText variant="caption" style={{ fontWeight: fontWeight.bold }}>
            {label}
          </AppText>
          {secureTextEntry && (
            <Pressable
              onPress={() => setIsHidden((hidden) => !hidden)}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={isHidden ? 'Show password' : 'Hide password'}
            >
              <AppText variant="caption" color="primary" style={{ fontWeight: fontWeight.bold }}>
                {isHidden ? 'Show' : 'Hide'}
              </AppText>
            </Pressable>
          )}
        </View>
      )}

      <TextInput
        {...rest}
        ref={ref}
        editable={editable}
        multiline={multiline}
        secureTextEntry={isHidden}
        onFocus={(e) => {
          setIsFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.primary}
        cursorColor={colors.primary}
        accessibilityLabel={label}
        accessibilityHint={message}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor,
            borderRadius: radius.sm,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            fontSize: fontSize.body,
          },
          multiline && styles.multiline,
          !editable && styles.readOnly,
          style,
        ]}
      />

      {!!message && (
        <AppText
          variant="caption"
          color={error ? 'danger' : 'textMuted'}
          accessibilityLiveRegion="polite" // Android announces new errors
        >
          {message}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  input: { borderWidth: 1, minHeight: 44 },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  readOnly: { opacity: 0.6 },
});