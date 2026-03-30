import axios from "axios";

export const getWeatherData = async (lat: number, lon: number) => {
  const response = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: {
      latitude: lat,
      longitude: lon,

      hourly: [
        "temperature_2m",
        "relativehumidity_2m",
        "precipitation",
        "visibility",
        "windspeed_10m",
      ],

      daily: [
        "temperature_2m_max",
        "temperature_2m_min",
        "sunrise",
        "sunset",
        "uv_index_max",
        "precipitation_probability_max",
        "windspeed_10m_max",
      ],

      timezone: "auto",
    },
  });

  return response.data;
};