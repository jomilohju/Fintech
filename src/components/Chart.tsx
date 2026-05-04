import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { cn } from "../lib/utils";

const data = [
  { name: "Mon", received: 4000, sent: 2400 },
  { name: "Tue", received: 3000, sent: 1398 },
  { name: "Wed", received: 6500, sent: 4800 },
  { name: "Thu", received: 4780, sent: 3908 },
  { name: "Fri", received: 8900, sent: 4800 },
  { name: "Sat", received: 6390, sent: 3800 },
  { name: "Sun", received: 10490, sent: 4300 },
];

export function PerformanceChart() {
  return (
    <div className="w-full h-[200px] mt-2 relative">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5AA5AA" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#5AA5AA" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: "#94a3b8", fontSize: 11, fontWeight: 700 }}
            dy={10}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(90,165,170,0.3)', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <Area 
            type="monotone" 
            dataKey="sent" 
            stroke="#94a3b8" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorSent)" 
            activeDot={{ r: 5, fill: "#94a3b8", stroke: "#FFFFFF", strokeWidth: 2 }}
          />
          <Area 
            type="monotone" 
            dataKey="received" 
            stroke="#5AA5AA" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorReceived)" 
            activeDot={{ r: 6, fill: "#5AA5AA", stroke: "#FFFFFF", strokeWidth: 3, className: "shadow-[0_0_15px_rgba(90,165,170,0.8)]" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-xl border border-white p-3 rounded-2xl shadow-xl flex flex-col gap-2">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2">
            <div 
               className="w-2 h-2 rounded-full" 
               style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-500 text-xs font-bold w-14 capitalize">
              {entry.dataKey}
            </span>
            <span className="text-slate-800 font-extrabold text-sm">
              ${entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};
