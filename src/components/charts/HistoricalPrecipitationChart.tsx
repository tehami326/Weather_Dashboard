import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Brush } from "recharts";
import ChartWrapper from "./ChartWrapper";

const darkTooltip = {
  contentStyle: { background: "#1e2433", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontSize: "12px" },
  labelStyle: { color: "#94a3b8" },
};

const HistoricalPrecipitationChart = ({ data }: any) => {
  const chartData = data.daily.time.map((date: string, index: number) => ({
    date,
    precipitation: data.daily.precipitation_sum[index],
  }));

  return (
    <div className="relative overflow-hidden bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 mt-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="flex items-center gap-2 mb-5">
        <span className="text-base">🌧️</span>
        <h2 className="text-[13px] font-semibold text-slate-200">Precipitation Trends</h2>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
          <span className="text-[11px] text-slate-500">mm/day</span>
        </div>
      </div>
      <ChartWrapper minWidth={600} height={256}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="date" stroke="#334155" tick={{ fill: "#475569", fontSize: 11 }} />
            <YAxis stroke="#334155" tick={{ fill: "#475569", fontSize: 11 }} />
            <Tooltip {...darkTooltip} />
            <Bar dataKey="precipitation" fill="#818cf8" radius={[3, 3, 0, 0]} />
            <Brush dataKey="date" height={24} stroke="#1e293b" fill="#0f172a" travellerWidth={6} />
          </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </div>
  );
};

export default HistoricalPrecipitationChart;