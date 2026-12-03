import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { AppText } from './app_text';
import { useTheme } from '@/theme';
import { WeatherCode } from '@/utils/weather_codes';

type SmallWeatherCardProps = {
  onPress?: () => void;
  temperature: number;
  weather: WeatherCode
  highTemperature: number;
  lowTemperature: number;
  day: string;
};

export function SmallWeatherCard({ onPress, temperature, weather, highTemperature, lowTemperature, day }: SmallWeatherCardProps) {

    const { colors, spacing, radius } = useTheme();

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, borderColor: colors.border }]} onPress={onPress}>

<View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
    <AppText variant="heading">{day} - </AppText>
      <AppText variant="body">{weather.icon && weather.icon + " "}{temperature}°</AppText>
      </View>

      {weather && 
        <AppText variant="caption">{weather.label}</AppText>
      }

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});
