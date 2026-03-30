import { useEffect, useState } from "react";
import { getHistoricalData } from "../services/archiveApi";

type State = {
  data: any;
  loading: boolean;
  error: string | null;
};

export const useHistorical = (
  lat: number | null,
  lon: number | null,
  startDate: string,
  endDate: string
) => {
  const [state, setState] = useState<State>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!lat || !lon || !startDate || !endDate) return;

    const fetchData = async () => {
      try {
        setState({ data: null, loading: true, error: null });

        const data = await getHistoricalData(
          lat,
          lon,
          startDate,
          endDate
        );

        setState({ data, loading: false, error: null });
      } catch (err: any) {
        setState({ data: null, loading: false, error: err.message });
      }
    };

    fetchData();
  }, [lat, lon, startDate, endDate]);

  return state;
};