// utils/weatherCodes.js
const WEATHER_CODES = {
  0:  { label: 'Clear sky',              icon: '☀️', nightIcon: '🌙' },
  1:  { label: 'Mainly clear',           icon: '🌤️', nightIcon: '🌙' },
  2:  { label: 'Partly cloudy',          icon: '⛅', nightIcon: '☁️' },
  3:  { label: 'Overcast',               icon: '☁️' },
  45: { label: 'Fog',                    icon: '🌫️' },
  48: { label: 'Freezing fog',           icon: '🌫️' },
  51: { label: 'Light drizzle',          icon: '🌦️' },
  53: { label: 'Drizzle',                icon: '🌦️' },
  55: { label: 'Heavy drizzle',          icon: '🌧️' },
  56: { label: 'Light freezing drizzle', icon: '🌧️' },
  57: { label: 'Freezing drizzle',       icon: '🌧️' },
  61: { label: 'Light rain',             icon: '🌧️' },
  63: { label: 'Rain',                   icon: '🌧️' },
  65: { label: 'Heavy rain',             icon: '🌧️' },
  66: { label: 'Light freezing rain',    icon: '🌧️' },
  67: { label: 'Freezing rain',          icon: '🌧️' },
  71: { label: 'Light snow',             icon: '🌨️' },
  73: { label: 'Snow',                   icon: '🌨️' },
  75: { label: 'Heavy snow',             icon: '❄️' },
  77: { label: 'Snow grains',            icon: '🌨️' },
  80: { label: 'Light showers',          icon: '🌦️' },
  81: { label: 'Showers',                icon: '🌧️' },
  82: { label: 'Violent showers',        icon: '🌧️' },
  85: { label: 'Light snow showers',     icon: '🌨️' },
  86: { label: 'Heavy snow showers',     icon: '❄️' },
  95: { label: 'Thunderstorm',           icon: '⛈️' },
  96: { label: 'Thunderstorm with hail', icon: '⛈️' },
  99: { label: 'Thunderstorm with heavy hail', icon: '⛈️' },
};

export function describeWeather(code: number, isDay = true) {
  const entry = WEATHER_CODES[code as keyof typeof WEATHER_CODES];
  if (!entry) return { label: 'Unknown', icon: '🌡️' }; // never crash on a code you didn't expect

  return {
    label: entry.label,
    icon: !isDay && 'nightIcon' in entry ? entry.nightIcon : entry.icon,
  };
}

export type WeatherCode = {
  label: string;
  icon: string;
  nightIcon?: string;
};