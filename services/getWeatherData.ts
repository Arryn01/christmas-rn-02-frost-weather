import { fetchWeatherApi } from "openmeteo";

type WeatherData = {
    latitude: number;
    longitude: number;
    daily: {
        time: any;
        temperature_2m_mean: any;
    };
    hourly: {
        time: any;
        temperature_2m: any;
        rain: any;
        showers: any;
        weather_code: any;
        snowfall: any;
        snow_depth: any;
    };
};

export async function getWeatherData(latitudeProp: number, longitudeProp: number): Promise<WeatherData> {

    const params = {
        latitude: latitudeProp,
        longitude: longitudeProp,
        daily: "temperature_2m_mean",
        hourly: ["temperature_2m", "rain", "showers", "weather_code", "snowfall", "snow_depth"],
        timezone: "GMT",
    };
    const url = "https://api.open-meteo.com/v1/forecast";
    const responses = await fetchWeatherApi(url, params);

    // Process first location. Add a for-loop for multiple locations or weather models
    const response = responses[0];

    // Attributes for timezone and location
    const latitude = response.latitude();
    const longitude = response.longitude();
    const elevation = response.elevation();
    const timezone = response.timezone();
    const timezoneAbbreviation = response.timezoneAbbreviation();
    const utcOffsetSeconds = response.utcOffsetSeconds();

    console.log(
        `\nCoordinates: ${Math.abs(latitude)}°${latitude < 0 ? 'S' : 'N'} ${Math.abs(longitude)}°${longitude < 0 ? 'W' : 'E'}`,
        `\nElevation: ${elevation}m asl`,
        `\nTimezone: ${timezone} ${timezoneAbbreviation}`,
        `\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
    );

    const hourly = response.hourly()!;
    const daily = response.daily()!;

    // Note: The order of weather variables in the URL query and the indices below need to match!
    const weatherData: WeatherData = {
        latitude: latitude,
        longitude: longitude,
        daily: {
		time: Array.from(
			{ length: (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval() }, 
			(_ , i) => new Date((Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000)
		),
		temperature_2m_mean: daily.variables(0)!.valuesArray(),
	},
        hourly: {
            time: Array.from(
                { length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() },
                (_, i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)
            ),
            temperature_2m: hourly.variables(0)!.valuesArray(),
            rain: hourly.variables(1)!.valuesArray(),
            showers: hourly.variables(2)!.valuesArray(),
            weather_code: hourly.variables(3)!.valuesArray(),
            snowfall: hourly.variables(4)!.valuesArray(),
            snow_depth: hourly.variables(5)!.valuesArray(),
        },
    };


    return weatherData;

}
