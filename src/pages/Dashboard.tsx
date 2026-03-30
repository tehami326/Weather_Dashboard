import { useGeolocation } from "../hooks/useGeolocation";
import { useWeather } from "../hooks/useWeather";
import { useAirQuality } from "../hooks/useAirQuality";

import WeatherCard from "../components/ui/WeatherCard";
import TemperatureChart from "../components/charts/TemperatureChart";
import HumidityChart from "../components/charts/HumidityChart";
import PrecipitationChart from "../components/charts/PrecipitationChart";
import WindChart from "../components/charts/WindChart";
import AirQualityChart from "../components/charts/AirQualityChart";


const SkeletonCard = () => (
  <div className="rounded-2xl bg-white/4 border border-white/6 p-4 h-24
                  animate-pulse" />
);


const SectionLabel = ({ icon, label }: { icon: string; label: string }) => (
  <div className="flex items-center gap-2 mb-3 mt-6">
    <span className="text-sm">{icon}</span>
    <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
      {label}
    </span>
    <div className="flex-1 h-px bg-white/5" />
  </div>
);

const Dashboard = () => {
  const { latitude, longitude, error: geoError } = useGeolocation();
  const { data, loading, error } = useWeather(latitude, longitude);
  const {
    data: airData,
    loading: airLoading,
    error: airError,
  } = useAirQuality(latitude, longitude);

  
  if (loading) {
    return (
      <div className="space-y-4">
        
        <div className="h-7 w-48 bg-white/6 animate-pulse rounded-lg" />
        <div className="h-4 w-32 bg-white/4 animate-pulse rounded-lg" />

        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mt-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
        <span className="text-4xl">⚠️</span>
        <p className="text-red-400 text-sm text-center max-w-xs">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">

      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between
                      gap-2 mb-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
            Weather Dashboard
          </h1>
          {latitude && longitude && (
            <p className="text-[12px] text-slate-500 mt-0.5">
              📍 {latitude.toFixed(2)}°N, {longitude.toFixed(2)}°E
            </p>
          )}
        </div>

        
        <div className="flex items-center gap-2 self-start sm:self-auto
                        bg-white/4 border border-white/[0.07]
                        rounded-full px-3 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400
                           animate-pulse inline-block" />
          <span className="text-[11px] text-slate-400">
            Live · Updated just now
          </span>
        </div>
      </div>

      
      {geoError && (
        <div className="flex items-center gap-2 text-amber-400 bg-amber-400/10
                        border border-amber-400/20 rounded-xl px-4 py-2.5 text-sm">
          <span>⚠️</span> {geoError}
        </div>
      )}

      {data && (
        <>
         
          <SectionLabel icon="🌤️" label="Current Conditions" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4
                          lg:grid-cols-5 gap-3">
            <WeatherCard title="Temp Max"     value={data.daily.temperature_2m_max[0]}        unit="°C"   icon="🌡️" color="blue"   />
            <WeatherCard title="Temp Min"     value={data.daily.temperature_2m_min[0]}        unit="°C"   icon="❄️"  color="teal"   />
            <WeatherCard title="UV Index"     value={data.daily.uv_index_max[0]}                          icon="☀️"  color="amber"  />
            <WeatherCard title="Wind Speed"   value={data.daily.windspeed_10m_max[0]}         unit="km/h" icon="💨" color="amber"  />
            <WeatherCard title="Sunrise"      value={data.daily.sunrise[0].slice(11, 16)}                 icon="🌅" color="purple" />
            <WeatherCard title="Sunset"       value={data.daily.sunset[0].slice(11, 16)}                  icon="🌇" color="purple" />
            <WeatherCard title="Precipitation"value={data.hourly.precipitation[0]}            unit="mm"   icon="☔" color="blue"   />
            <WeatherCard title="Humidity"     value={data.hourly.relativehumidity_2m[0]}      unit="%"    icon="💧" color="teal"   />
            <WeatherCard title="Rain Prob."   value={data.daily.precipitation_probability_max[0]} unit="%" icon="🌂" color="blue" />
          </div>

          
          {airLoading && (
            <div className="flex items-center gap-2 text-slate-500 text-sm mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500
                               animate-pulse inline-block" />
              Fetching air quality data...
            </div>
          )}

          {airError && (
            <div className="flex items-center gap-2 text-red-400
                            bg-red-400/10 border border-red-400/20
                            rounded-xl px-4 py-2.5 text-sm mt-2">
              <span>⚠️</span> {airError}
            </div>
          )}

          {airData && (
            <>
              <SectionLabel icon="🌫️" label="Air Quality" />

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4
                              lg:grid-cols-5 gap-3">
                <WeatherCard title="PM10" value={airData.hourly.pm10[0]}               unit="µg/m³" icon="🌫️" color="red"    />
                <WeatherCard title="PM2.5" value={airData.hourly.pm2_5[0]}             unit="µg/m³" icon="🔬" color="purple" />
                <WeatherCard title="CO"   value={airData.hourly.carbon_monoxide[0]}    unit="µg/m³" icon="💨" color="amber"  />
                <WeatherCard title="NO2"  value={airData.hourly.nitrogen_dioxide[0]}   unit="µg/m³" icon="⚗️" color="green"  />
                <WeatherCard title="SO2"  value={airData.hourly.sulphur_dioxide[0]}    unit="µg/m³" icon="🧪" color="teal"   />
              </div>
            </>
          )}

          
          <SectionLabel icon="📊" label="Hourly Charts" />

          <div className="space-y-4">
            <TemperatureChart data={data} />
            <HumidityChart data={data} />
            <PrecipitationChart data={data} />
            <WindChart data={data} />
            {airData && <AirQualityChart data={airData} />}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;