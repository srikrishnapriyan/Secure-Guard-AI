interface RiskScoreCircleProps {
  score: number;
  size?: number;
}

export function RiskScoreCircle({ score, size = 120 }: RiskScoreCircleProps) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getRiskLevel = () => {
    if (score >= 70) return { label: 'High Risk', color: '#ef4444', glowColor: 'rgba(239, 68, 68, 0.4)' };
    if (score >= 40) return { label: 'Medium Risk', color: '#f59e0b', glowColor: 'rgba(245, 158, 11, 0.4)' };
    return { label: 'Low Risk', color: '#10b981', glowColor: 'rgba(16, 185, 129, 0.4)' };
  };

  const risk = getRiskLevel();

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#1e293b"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={risk.color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            filter="url(#glow)"
            style={{
              transition: 'stroke-dashoffset 1s ease-in-out',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-3xl font-bold" style={{ color: risk.color }}>
            {score}
          </div>
          <div className="text-xs text-gray-400">/ 100</div>
        </div>
      </div>
      <div className="mt-3 px-4 py-1 rounded-full text-sm border" style={{
        color: risk.color,
        borderColor: risk.color + '40',
        backgroundColor: risk.color + '10'
      }}>
        {risk.label}
      </div>
    </div>
  );
}
