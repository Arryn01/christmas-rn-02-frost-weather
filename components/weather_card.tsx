import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { AppText } from './app_text';
import { useTheme } from '@/theme';
import { WeatherCode } from '@/utils/weather_codes';

type WeatherCardProps = {
  onPress?: () => void;
  temperature: number;
  weather: WeatherCode;
  highTemperature: number;
  lowTemperature: number;
};

export function WeatherCard({ onPress, temperature, weather, highTemperature, lowTemperature }: WeatherCardProps) {

    const { colors, spacing, radius } = useTheme();

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, borderColor: colors.border }]} onPress={onPress}>

        <View>

      <AppText variant="super">{weather.icon && weather.icon + " "}{temperature}°</AppText>

      {weather && 
      
      
        <View style={{ alignItems: 'center' }}>
          <AppText variant="heading">{weather.label}</AppText>
        </View>
      
      }

        </View>

          <AppText variant="body">High: {highTemperature}° {'\u2191'} {'\t'}{'\u2022'}{'\t'} Low: {lowTemperature}° {'\u2193'}</AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: "100%",
    height: 150,
    borderWidth: 1,
  },
});
