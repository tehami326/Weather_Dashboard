import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import ChartWrapper from "./ChartWrapper";

const darkTooltip = {
  contentStyle: { background: "#1e2433", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontSize: "12px" },
  labelStyle: { color: "#94a3b8" },
};

const AirQualityChart = ({ data }: any) => {
  const chartData = data.hourly.time.map((time: string, index: number) => ({
    time: time.slice(11, 16),
    pm10: data.hourly.pm10[index],
    pm25: data.hourly.pm2_5[index],
  }));

  return (
    <div className="relative overflow-hidden bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 mt-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="flex items-center gap-2 mb-5">
        <span className="text-base">🌫️</span>
        <h2 className="text-[13px] font-semibold text-slate-200">PM10 vs PM2.5</h2>
        <div className="ml-auto flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
            <span className="text-[11px] text-slate-500">PM10</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-violet-400 inline-block" />
            <span className="text-[11px] text-slate-500">PM2.5</span>
          </div>
        </div>
      </div>
      <ChartWrapper minWidth={600} height={256}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="time" stroke="#334155" tick={{ fill: "#475569", fontSize: 11 }} />
            <YAxis stroke="#334155" tick={{ fill: "#475569", fontSize: 11 }} />
            <Tooltip {...darkTooltip} />
            <Line dataKey="pm10" stroke="#f87171" strokeWidth={2} dot={false} />
            <Line dataKey="pm25" stroke="#a78bfa" strokeWidth={2} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </div>
  );
};

export default AirQualityChart;