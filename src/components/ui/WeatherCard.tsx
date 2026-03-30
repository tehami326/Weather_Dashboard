type Props = {
  title: string;
  value: string | number;
  icon?: string;
  unit?: string;
  color?: "blue" | "teal" | "amber" | "purple" | "red" | "green";
};

const colorMap = {
  blue:   "text-blue-400",
  teal:   "text-teal-400",
  amber:  "text-amber-400",
  purple: "text-violet-400",
  red:    "text-red-400",
  green:  "text-emerald-400",
};

const WeatherCard = ({ title, value, icon, unit, color = "blue" }: Props) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl
                    bg-white/4 border border-white/8
                    p-4 transition-all duration-200
                    hover:bg-white/[0.07] hover:border-white/[0.14]
                    hover:-translate-y-0.5 cursor-default">

      
      <div className="absolute inset-x-0 top-0 h-px
                      bg-linear-to-r from-transparent via-white/10 to-transparent" />

      
      {icon && (
        <span className="block text-base mb-2.5">{icon}</span>
      )}

      
      <p className="text-[11px] font-medium uppercase tracking-widest text-slate-500">
        {title}
      </p>

      
      <h2 className={`text-[22px] font-semibold mt-1 tracking-tight
                      ${colorMap[color]}`}>
        {value}
        {unit && (
          <span className="text-xs font-normal text-slate-500 ml-0.5">
            {unit}
          </span>
        )}
      </h2>
    </div>
  );
};

export default WeatherCard;