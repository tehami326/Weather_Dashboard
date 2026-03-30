import axios from "axios";

export const getHistoricalData = async (
  lat: number,
  lon: number,
  startDate: string,
  endDate: string
) => {
  const response = await axios.get(
    "https://archive-api.open-meteo.com/v1/archive",
    {
      params: {
        latitude: lat,
        longitude: lon,
        start_date: startDate,
        end_date: endDate,

        daily: [
          "temperature_2m_max",
          "temperature_2m_min",
          "temperature_2m_mean",
          "precipitation_sum",
          "windspeed_10m_max",
        ],

        timezone: "auto",
      },
    }
  );

  return response.data;
};