import { useState } from "react";
import { useGeolocation } from "../hooks/useGeolocation";
import { useHistorical } from "../hooks/useHistorical";

import HistoricalTemperatureChart from "../components/charts/HistoricalTemperatureChart";
import HistoricalPrecipitationChart from "../components/charts/HistoricalPrecipitationChart";
import HistoricalWindChart from "../components/charts/HistoricalWindChart";


const SkeletonChart = () => (
  <div className="rounded-2xl bg-white/4 border border-white/6
                  h-64 animate-pulse" />
);


const SectionLabel = ({ icon, label }: { icon: string; label: string }) => (
  <div className="flex items-center gap-2 mb-3 mt-6">
    <span className="text-sm">{icon}</span>
    <span className="text-[11px] font-semibold uppercase tracking-widest
                     text-slate-500">
      {label}
    </span>
    <div className="flex-1 h-px bg-white/5" />
  </div>
);

const Historical = () => {
  const { latitude, longitude } = useGeolocation();

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate]     = useState("");

  const isInvalidRange =
    startDate && endDate && new Date(endDate) < new Date(startDate);

  const { data, loading, error } = useHistorical(
    latitude,
    longitude,
    isInvalidRange ? "" : startDate,
    isInvalidRange ? "" : endDate
  );

  return (
    <div className="space-y-2">

      
      <div className="mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-100
                       tracking-tight">
          Historical Weather
        </h1>
        <p className="text-[12px] text-slate-500 mt-1">
          Select a date range to explore past weather data
        </p>
      </div>

      
      <div className="flex flex-col sm:flex-row gap-3 items-stretch
                      sm:items-end flex-wrap">


        <div className="flex flex-col gap-1.5 flex-1 min-w-35">
          <label className="text-[11px] font-semibold uppercase
                            tracking-widest text-slate-500">
            Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-white/5 border border-white/10
                       rounded-xl px-3 py-2.5 text-[13px] text-slate-200
                       outline-none transition-all duration-150
                       focus:border-indigo-500/50 focus:bg-indigo-500/8
                       [scheme-dark]"
          />
        </div>

        
        <div className="hidden sm:flex items-end pb-3 text-slate-600
                        text-sm select-none">
          →
        </div>

        
        <div className="flex flex-col gap-1.5 flex-1 min-w-35">
          <label className="text-[11px] font-semibold uppercase
                            tracking-widest text-slate-500">
            End Date
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-white/5 border border-white/10
                       rounded-xl px-3 py-2.5 text-[13px] text-slate-200
                       outline-none transition-all duration-150
                       focus:border-indigo-500/50 focus:bg-indigo-500/8
                       [scheme-dark]"
          />
        </div>
      </div>

      
      {!startDate && !endDate && (
        <div className="flex items-center gap-2 text-[12px] text-slate-500
                        bg-white/3 border border-white/6
                        rounded-xl px-4 py-3 mt-1">
          <span>💡</span>
          Pick a start and end date to load temperature, precipitation
          and wind trends
        </div>
      )}

      
      {isInvalidRange && (
        <div className="flex items-center gap-2 bg-red-400/8
                        border border-red-400/20 rounded-xl
                        px-4 py-2.5 text-red-400 text-[13px]">
          <span>⚠️</span>
          End date cannot be before start date
        </div>
      )}

      
      {error && (
        <div className="flex items-center gap-2 bg-red-400/8
                        border border-red-400/20 rounded-xl
                        px-4 py-2.5 text-red-400 text-[13px]">
          <span>⚠️</span> {error}
        </div>
      )}

     
      {loading && (
        <div className="space-y-4 mt-4">
          <div className="h-5 w-40 bg-white/6 animate-pulse
                          rounded-lg" />
          <SkeletonChart />
          <SkeletonChart />
          <SkeletonChart />
        </div>
      )}

      
      {data && !isInvalidRange && (
        <>
          <SectionLabel icon="📊" label="Historical Trends" />
          <div className="space-y-4">
            <HistoricalTemperatureChart data={data} />
            <HistoricalPrecipitationChart data={data} />
            <HistoricalWindChart data={data} />
          </div>
        </>
      )}

    </div>
  );
};

export default Historical;