import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app_text';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text_field';
import { useTheme } from '@/theme';
import { useEffect, useState } from 'react';
import { Divider } from '@/components/divider';
import { WeatherCard } from '@/components/weather_card';
import { getWeatherData } from '@/services/getWeatherData';
import * as Location from 'expo-location';
import { describeWeather, WeatherCode } from '@/utils/weather_codes';
import { SmallWeatherCard } from '@/components/small_weather_card';

type TemperatureProp = {
  temperature: number;
  highTemperature: number;
  lowTemperature: number;
}

type DailyWeather = {
  day: string;
  temperature: number;
  highTemperature: number;
  lowTemperature: number;
  weather: WeatherCode;
}

export default function Index() {
  
  const { colors } = useTheme();
  
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [weatherData, setWeatherData] = useState<any>(null);

  const [currentWeather, setCurrentWeather] = useState<TemperatureProp>({
    temperature: 0.0,
    highTemperature: 0.0,
    lowTemperature: 0.0
  });

  const [currentWeatherCode, setCurrentWeatherCode] = useState<number>(0);
  const [currentWeatherDescription, setCurrentWeatherDescription] = useState<WeatherCode | null>(null);
  const [dailyWeather, setDailyWeather] = useState<DailyWeather[]>([]);

  useEffect(() => {

    async function getCurrentLocation() {
      
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    }

    getCurrentLocation();
  }, [])

  useEffect(() => {
    if (location) {
      getWeatherData(location.coords.latitude, location.coords.longitude).then((data) => {
        setWeatherData(data);
      });
    }
  }, [location])

  const getWeatherDescription = (code: number) => {

    const description = describeWeather(code);

    setCurrentWeatherDescription(description);

    return description;

  }

  const getCurrentWeather = () => {
    
    const date = new Date().toISOString().split('T')[0];
    const time = new Date().getUTCHours();

    const formattedDate = new Date(date + 'T' + time.toString().padStart(2, '0') + ':00:00.000Z');

    const index = weatherData?.hourly?.time?.findIndex((t: Date) => new Date(t).getTime() === formattedDate.getTime());

    const temperature = Math.round((weatherData?.hourly?.temperature_2m?.[index] ?? 0.0) * 10) / 10;
    const weatherCode = weatherData?.hourly?.weather_code[index];

    const todaysTemperatures = weatherData?.hourly?.temperature_2m?.filter((_: number, i: number) => {
      const date = new Date(weatherData?.hourly?.time[i]).toISOString().split('T')[0];
      return date === new Date().toISOString().split('T')[0];
    }) ?? [];

    const highTemperature = todaysTemperatures.length ? Math.max(...todaysTemperatures) : 0;
    const lowTemperature = todaysTemperatures.length ? Math.min(...todaysTemperatures) : 0;

    return { temperature, weatherCode, highTemperature, lowTemperature };

  }

  const getWeatherCodes = () => {
    if (!weatherData?.daily?.time || !weatherData?.hourly?.time) return [];

    return weatherData.daily.time.slice(0, 7).map((dayTime: Date) => {
      const day = new Date(dayTime).toISOString().split('T')[0];

      const dayIndices = weatherData.hourly.time
        .map((time: Date, index: number) => index)
        .filter((index: number) => new Date(weatherData.hourly.time[index]).toISOString().split('T')[0] === day);

      if (!dayIndices.length) return describeWeather(0);

      const noonIndex = dayIndices.reduce((closest: number, index: number) => {
        const currentHour = new Date(weatherData.hourly.time[index]).getUTCHours();
        const closestHour = new Date(weatherData.hourly.time[closest]).getUTCHours();
        return Math.abs(currentHour - 12) < Math.abs(closestHour - 12) ? index : closest;
      }, dayIndices[0]);

      return describeWeather(weatherData.hourly.weather_code[noonIndex] ?? 0);
    });
  }

  const getDailyWeather = () => {
    if (!weatherData?.daily?.time || !weatherData?.hourly?.time) return [];

    const weatherCodes = getWeatherCodes();

    return weatherData.daily.time.slice(0, 7).map((dayTime: Date, index: number) => {
      const day = new Date(dayTime).toISOString().split('T')[0];

      const dayTemperatures = weatherData.hourly.temperature_2m.filter((_: number, i: number) => {
        return new Date(weatherData.hourly.time[i]).toISOString().split('T')[0] === day;
      });

      const highTemperature = dayTemperatures.length ? Math.max(...dayTemperatures) : 0;
      const lowTemperature = dayTemperatures.length ? Math.min(...dayTemperatures) : 0;

      return {
        day: new Date(dayTime).toLocaleDateString('en-US', { weekday: 'long' }),
        temperature: Math.round((weatherData.daily.temperature_2m_mean[index] ?? 0) * 10) / 10,
        highTemperature: Math.round(highTemperature * 10) / 10,
        lowTemperature: Math.round(lowTemperature * 10) / 10,
        weather: weatherCodes[index] ?? describeWeather(0),
      };
    });
  }

  useEffect(() => {
    if (weatherData) {
      let { temperature, weatherCode, highTemperature, lowTemperature } = getCurrentWeather();

      const temperatureProp = {
        temperature: temperature,
        highTemperature: Math.round(highTemperature * 10) / 10,
        lowTemperature: Math.round(lowTemperature * 10) / 10
      }

      setCurrentWeather(temperatureProp);
      setCurrentWeatherCode(weatherCode);
      setDailyWeather(getDailyWeather());
    }
  }, [weatherData])

  useEffect(() => {
    const description = getWeatherDescription(currentWeatherCode);
    setCurrentWeatherDescription(description);
  }, [currentWeatherCode]);

  return (
    <Screen edges={[]}>

      <View style={styles.row}>

        <Image source={require('@/assets/images/snowflake.png')} tintColor={colors.text} style={{ width: 40, height: 40 }} />

        <AppText variant="title">Frost Weather</AppText>

      </View>

      <Divider />

      <AppText variant="heading">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</AppText>

      <WeatherCard temperature={currentWeather.temperature} highTemperature={currentWeather.highTemperature} lowTemperature={currentWeather.lowTemperature} weather={currentWeatherDescription || {label: "Cloudy", icon: '☁️'}} />

      <Divider />

      <AppText variant="title">Next 7 Days</AppText>

      {dailyWeather.map((dayWeather) => (
        <SmallWeatherCard
          key={dayWeather.day}
          day={dayWeather.day}
          temperature={dayWeather.temperature}
          highTemperature={dayWeather.highTemperature}
          lowTemperature={dayWeather.lowTemperature}
          weather={dayWeather.weather}
        />
      ))}

      <Divider />

    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});

