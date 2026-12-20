import { Activity, ShieldAlert, ShieldCheck, TrendingUp } from 'lucide-react';

interface StatsCardsProps {
  totalScanned: number;
  phishingDetected: number;
  safeUrls: number;
}

export function StatsCards({ totalScanned, phishingDetected, safeUrls }: StatsCardsProps) {
  const stats = [
    {
      label: 'Total Scanned',
      value: totalScanned,
      icon: Activity,
      color: 'blue',
      gradient: 'from-blue-500/20 to-blue-600/20',
      iconColor: 'text-blue-400',
      border: 'border-blue-500/30',
    },
    {
      label: 'Phishing Detected',
      value: phishingDetected,
      icon: ShieldAlert,
      color: 'red',
      gradient: 'from-red-500/20 to-rose-600/20',
      iconColor: 'text-red-400',
      border: 'border-red-500/30',
    },
    {
      label: 'Safe URLs',
      value: safeUrls,
      icon: ShieldCheck,
      color: 'emerald',
      gradient: 'from-emerald-500/20 to-green-600/20',
      iconColor: 'text-emerald-400',
      border: 'border-emerald-500/30',
    },
    {
      label: 'Detection Rate',
      value: totalScanned > 0 ? `${Math.round((safeUrls / totalScanned) * 100)}%` : '0%',
      icon: TrendingUp,
      color: 'purple',
      gradient: 'from-purple-500/20 to-violet-600/20',
      iconColor: 'text-purple-400',
      border: 'border-purple-500/30',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`relative overflow-hidden rounded-xl border ${stat.border} bg-gradient-to-br ${stat.gradient} backdrop-blur-sm p-5 group hover:scale-105 transition-transform duration-300`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <stat.icon className={`size-6 ${stat.iconColor}`} />
              <div className={`size-10 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center border ${stat.border}`}>
                <stat.icon className={`size-5 ${stat.iconColor}`} />
              </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
