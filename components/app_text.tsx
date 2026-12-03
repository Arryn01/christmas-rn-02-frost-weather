import { Text, type TextProps, type TextStyle } from 'react-native';

import { useTheme, type ColorName } from '@/theme';

export type TextVariant = 'caption' | 'body' | 'heading' | 'title' | 'super';

type AppTextProps = TextProps & {
  variant?: TextVariant;
  color?: ColorName;
};

/**
 * Displays text with fixed font sizes and weights from the theme
 * 
 * @param children - The text content to display
 * @param {TextVariant} [props.variant] - The text variant (caption, body, heading, title)
 * @param color - Optional custom color for the text
 * @returns 
 */
export function AppText({ variant = 'body', color = 'text', style, children, ...rest }: AppTextProps) {
  
 const { colors, fontSize, fontWeight } = useTheme();

  const variantStyles: Record<TextVariant, TextStyle> = {
    caption: { fontSize: fontSize.caption, fontWeight: fontWeight.regular },
    body: { fontSize: fontSize.body, fontWeight: fontWeight.regular },
    heading: { fontSize: fontSize.heading, fontWeight: fontWeight.medium },
    title: { fontSize: fontSize.title, fontWeight: fontWeight.bold },
    super: { fontSize: fontSize.super, fontWeight: fontWeight.bold },
  };
  
return <Text style={[variantStyles[variant], { color: colors[color] }, style]} {...rest}>{children}</Text>;

}