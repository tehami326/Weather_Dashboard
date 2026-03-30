import { useEffect, useState } from "react";
import { getWeatherData } from "../services/weatherApi";

type WeatherState = {
  data: any;
  loading: boolean;
  error: string | null;
};

export const useWeather = (lat: number | null, lon: number | null) => {
  const [weather, setWeather] = useState<WeatherState>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!lat || !lon) return;

    const fetchWeather = async () => {
      try {
        setWeather({ data: null, loading: true, error: null });

        const data = await getWeatherData(lat, lon);

        setWeather({ data, loading: false, error: null });
      } catch (err: any) {
        setWeather({ data: null, loading: false, error: err.message });
      }
    };

    fetchWeather();
  }, [lat, lon]);

  return weather;
};