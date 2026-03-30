import axios from "axios";

export const getAirQuality = async (lat: number, lon: number) => {
  const response = await axios.get(
    "https://air-quality-api.open-meteo.com/v1/air-quality",
    {
      params: {
        latitude: lat,
        longitude: lon,
        hourly: ["pm10", "pm2_5", "carbon_monoxide", "nitrogen_dioxide", "sulphur_dioxide"],
        timezone: "auto",
      },
    }
  );

  return response.data;
};