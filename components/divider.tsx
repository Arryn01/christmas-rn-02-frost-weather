import { useTheme } from '@/theme';
import { StyleSheet, View } from 'react-native';

export function Divider() {

  const { colors, spacing } = useTheme();
  
  return (
    <View style={[styles.divider, { backgroundColor: colors.border, marginVertical: spacing.sm }]} />
  );
}

const styles = StyleSheet.create({
  divider: {
    height: 1,
  },
});
