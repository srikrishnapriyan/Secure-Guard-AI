import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface StatsChartProps {
  safeUrls: number;
  phishingDetected: number;
}

export function StatsChart({ safeUrls, phishingDetected }: StatsChartProps) {
  const data = [
    { name: 'Safe URLs', value: safeUrls, color: '#10b981' },
    { name: 'Phishing Detected', value: phishingDetected, color: '#ef4444' },
  ];

  const total = safeUrls + phishingDetected;

  if (total === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto mb-8">
        <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl p-8">
          <h3 className="text-white mb-4">Scan Statistics</h3>
          <div className="h-64 flex items-center justify-center">
            <p className="text-gray-400">No scans performed yet</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl p-8">
        <h3 className="text-white mb-6">Scan Statistics Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Legend
              wrapperStyle={{ color: '#fff' }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
