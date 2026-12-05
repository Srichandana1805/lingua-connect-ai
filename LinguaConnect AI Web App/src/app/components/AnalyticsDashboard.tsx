import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { MessageSquare, Languages, Mic, ArrowLeftRight, TrendingUp, TrendingDown } from "lucide-react";

const LANG_DATA = [
  { name: "Telugu", value: 38, color: "#f59e0b" },
  { name: "Hindi", value: 27, color: "#10b981" },
  { name: "English", value: 18, color: "#6366f1" },
  { name: "Tamil", value: 10, color: "#ec4899" },
  { name: "Kannada", value: 5, color: "#f97316" },
  { name: "Malayalam", value: 2, color: "#06b6d4" },
];

const ACTIVITY_DATA = [
  { day: "Mon", conversations: 142, translations: 86, voice: 94 },
  { day: "Tue", conversations: 198, translations: 112, voice: 130 },
  { day: "Wed", conversations: 167, translations: 95, voice: 108 },
  { day: "Thu", conversations: 224, translations: 148, voice: 162 },
  { day: "Fri", conversations: 289, translations: 176, voice: 201 },
  { day: "Sat", conversations: 185, translations: 103, voice: 122 },
  { day: "Sun", conversations: 134, translations: 72, voice: 88 },
];

const RESPONSE_DATA = [
  { time: "00:00", latency: 178 },
  { time: "04:00", latency: 145 },
  { time: "08:00", latency: 210 },
  { time: "12:00", latency: 189 },
  { time: "16:00", latency: 162 },
  { time: "20:00", latency: 193 },
  { time: "23:59", latency: 155 },
];

const STATS = [
  { label: "Total Conversations", value: "12,847", change: "+18.3%", up: true, icon: <MessageSquare size={20} />, color: "#6366f1" },
  { label: "Languages Used", value: "6", change: "+2 new", up: true, icon: <Languages size={20} />, color: "#8b5cf6" },
  { label: "Voice Requests", value: "8,392", change: "+24.1%", up: true, icon: <Mic size={20} />, color: "#06b6d4" },
  { label: "Translation Requests", value: "5,214", change: "-3.2%", up: false, icon: <ArrowLeftRight size={20} />, color: "#10b981" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-xl px-3 py-2.5 shadow-lg">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="text-xs font-medium" style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export function AnalyticsDashboard() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10">
          <h2 className="section-heading text-foreground mb-2">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Real-time usage metrics and performance insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                >
                  {stat.icon}
                </div>
                <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? "text-green-500" : "text-red-500"}`}>
                  {stat.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.change}
                </span>
              </div>
              <p className="font-display font-bold text-2xl text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Activity Chart */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-5">
            <p className="text-sm font-semibold text-foreground mb-4">Weekly Activity</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={ACTIVITY_DATA} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "11px" }} />
                <Bar dataKey="conversations" name="Conversations" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="translations" name="Translations" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="voice" name="Voice" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Language Pie */}
          <div className="glass-card rounded-2xl p-5">
            <p className="text-sm font-semibold text-foreground mb-4">Language Usage</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={LANG_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                  {LANG_DATA.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {LANG_DATA.map((l) => (
                <div key={l.name} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: l.color }} />
                  <span className="text-muted-foreground">{l.name}</span>
                  <span className="text-foreground font-medium ml-auto">{l.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="glass-card rounded-2xl p-5">
          <p className="text-sm font-semibold text-foreground mb-4">Response Latency (ms) — 24 Hour View</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={RESPONSE_DATA}>
              <defs>
                <linearGradient id="latencyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} domain={[100, 250]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="latency" name="Latency (ms)" stroke="#6366f1" strokeWidth={2} fill="url(#latencyGrad)" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-between mt-3 px-1">
            <p className="text-xs text-muted-foreground">Avg: <span className="text-foreground font-medium">176ms</span></p>
            <p className="text-xs text-muted-foreground">Peak: <span className="text-foreground font-medium">210ms</span></p>
            <p className="text-xs text-muted-foreground">Min: <span className="text-foreground font-medium">142ms</span></p>
            <p className="text-xs text-green-500">↓ 12% vs last week</p>
          </div>
        </div>
      </div>
    </section>
  );
}
