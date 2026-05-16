import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';

const accuracyData = [
  { model: 'ASR', accuracy: 92, f1: 0.91, latency: 420 },
  { model: 'LLM', accuracy: 87, f1: 0.85, latency: 680 },
  { model: 'Ritual', accuracy: 98, f1: 0.97, latency: 45 },
  { model: 'TTS', accuracy: 96, f1: 0.95, latency: 280 },
  { model: 'Safety', accuracy: 83, f1: 0.80, latency: 120 },
];

const radarData = accuracyData.map(d => ({
  model: d.model,
  Accuracy: d.accuracy,
  'F1×100': Math.round(d.f1 * 100),
  'Speed': Math.round(100 - (d.latency / 700) * 100),
}));

export default function EvalDashboard() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">Model Evaluation Dashboard</h3>
        <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">Live Metrics</span>
      </div>

      {/* Metrics table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1.5 px-2 text-muted-foreground font-semibold whitespace-nowrap">Model</th>
              <th className="text-right py-1.5 px-2 text-muted-foreground font-semibold whitespace-nowrap">Accuracy</th>
              <th className="text-right py-1.5 px-2 text-muted-foreground font-semibold whitespace-nowrap">F1 Score</th>
              <th className="text-right py-1.5 px-2 text-muted-foreground font-semibold whitespace-nowrap">Latency</th>
            </tr>
          </thead>
          <tbody>
            {accuracyData.map(d => (
              <tr key={d.model} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-1.5 px-2 font-bold text-foreground whitespace-nowrap">{d.model}</td>
                <td className="py-1.5 px-2 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <div className="w-16 bg-muted rounded-full h-1.5 overflow-hidden">
                      <div className="h-1.5 rounded-full bg-primary" style={{ width: `${d.accuracy}%` }} />
                    </div>
                    <span className="font-semibold text-foreground whitespace-nowrap">{d.accuracy}%</span>
                  </div>
                </td>
                <td className="py-1.5 px-2 text-right font-semibold text-foreground whitespace-nowrap">{d.f1.toFixed(2)}</td>
                <td className="py-1.5 px-2 text-right whitespace-nowrap">
                  <span className={`font-semibold ${d.latency < 200 ? 'text-green-600' : d.latency < 500 ? 'text-yellow-600' : 'text-orange-600'}`}>
                    {d.latency}ms
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bar chart — accuracy */}
      <div>
        <p className="text-[10px] text-muted-foreground mb-1 font-semibold uppercase tracking-wide">Accuracy & F1 Score</p>
        <div className="w-full min-w-0 overflow-hidden">
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={accuracyData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="model" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ fontSize: 11, backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
              />
              <Legend layout="horizontal" wrapperStyle={{ paddingTop: 4, fontSize: 10 }} />
              <Bar dataKey="accuracy" name="Accuracy %" fill="hsl(var(--primary))" radius={[3, 3, 0, 0]} />
              <Bar dataKey="f1" name="F1×1" fill="hsl(var(--accent))" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Radar chart */}
      <div>
        <p className="text-[10px] text-muted-foreground mb-1 font-semibold uppercase tracking-wide">Multi-Metric Radar</p>
        <div className="w-full min-w-0 overflow-hidden">
          <ResponsiveContainer width="100%" height={150}>
            <RadarChart data={radarData} margin={{ top: 4, right: 20, bottom: 4, left: 20 }}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="model" tick={{ fontSize: 10 }} />
              <Radar name="Accuracy" dataKey="Accuracy" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.25} />
              <Radar name="F1×100" dataKey="F1×100" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" fillOpacity={0.25} />
              <Radar name="Speed" dataKey="Speed" stroke="hsl(var(--chart-4))" fill="hsl(var(--chart-4))" fillOpacity={0.15} />
              <Legend layout="horizontal" wrapperStyle={{ paddingTop: 4, fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11, backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
