import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView, View } from 'react-native';
import { type Edge, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';
import { Snowfall } from './snowfall';

type BaseProps = {
  children: ReactNode;
  padded?: boolean;
  edges?: Edge[];
  snow?: boolean;
};

type ScrollableProps = BaseProps & {
  scrollable?: true;
  onRefresh?: () => void;
  refreshing?: boolean;
  footer?: ReactNode;
};

type FixedProps = BaseProps & {
  scrollable: false;
  onRefresh?: never;
  refreshing?: never;
  footer?: never;
};

export type ScreenProps = ScrollableProps | FixedProps;

export function Screen({
  children,
  scrollable = true,
  padded = true,
  edges = [],
  onRefresh,
  refreshing = false,
  footer,
  snow = false,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const { colors, spacing } = useTheme();

  const padding = {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  };

  return (
    <SafeAreaView
    edges={['top']}
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: edges.includes('top') ? insets.top : 0,
        paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
      }}
    >
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scrollable ? (
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={[{ flexGrow: 1, gap: spacing.lg }, padded && padding]}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
            showsVerticalScrollIndicator={false}
            refreshControl={
              onRefresh ? (
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor={colors.textMuted}
                  colors={[colors.primary]}
                />
              ) : undefined
            }
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[{ flex: 1, gap: spacing.lg }, padded && padding]}>{children}</View>
        )}
      </KeyboardAvoidingView>
      {footer && <View style={{ padding: spacing.lg, marginBottom: insets.bottom }}>{footer}</View>}
      {snow && <Snowfall count={30} image={require('@/assets/images/snow.png')} />}
      {snow && <Snowfall count={50} image={require('@/assets/images/snowflake.png')} />}
    </SafeAreaView>
  );
}