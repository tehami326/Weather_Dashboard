import { useEffect, useState } from "react";
import { getAirQuality } from "../services/airQualityApi";

type AirState = {
  data: any;
  loading: boolean;
  error: string | null;
};

export const useAirQuality = (lat: number | null, lon: number | null) => {
  const [air, setAir] = useState<AirState>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!lat || !lon) return;

    const fetchAir = async () => {
      try {
        setAir({ data: null, loading: true, error: null });

        const data = await getAirQuality(lat, lon);

        setAir({ data, loading: false, error: null });
      } catch (err: any) {
        setAir({ data: null, loading: false, error: err.message });
      }
    };

    fetchAir();
  }, [lat, lon]);

  return air;
};