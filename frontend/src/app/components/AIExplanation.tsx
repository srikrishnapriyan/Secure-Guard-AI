import { Bot, CheckCircle, AlertCircle, Info } from 'lucide-react';

interface AIExplanationProps {
  explanation: {
    summary: string;
    findings: string[];
    recommendations: string[];
  };
  riskLevel: 'low' | 'medium' | 'high';
}

export function AIExplanation({ explanation, riskLevel }: AIExplanationProps) {
  const riskColors = {
    low: { bg: 'from-emerald-500/10 to-green-600/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
    medium: { bg: 'from-amber-500/10 to-orange-600/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    high: { bg: 'from-red-500/10 to-rose-600/10', border: 'border-red-500/30', text: 'text-red-400' },
  };

  const colors = riskColors[riskLevel];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className={`relative overflow-hidden rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-xl p-8`}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border}`}>
            <Bot className={`size-6 ${colors.text}`} />
          </div>
          <div>
            <h3 className={colors.text}>AI Security Analysis</h3>
            <p className="text-xs text-gray-400">Powered by advanced threat detection algorithms</p>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-6 p-4 rounded-xl bg-slate-950/50 border border-slate-700/50">
          <p className="text-gray-300">{explanation.summary}</p>
        </div>

        {/* Findings */}
        {explanation.findings.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className={`size-5 ${colors.text}`} />
              <h4 className="text-white">Key Findings</h4>
            </div>
            <ul className="space-y-2">
              {explanation.findings.map((finding, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50 border border-slate-700/30">
                  <span className={`${colors.text} mt-0.5`}>•</span>
                  <span className="text-gray-300 text-sm flex-1">{finding}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Recommendations */}
        {explanation.recommendations.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Info className="size-5 text-blue-400" />
              <h4 className="text-white">Recommendations</h4>
            </div>
            <ul className="space-y-2">
              {explanation.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50 border border-slate-700/30">
                  <CheckCircle className="size-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm flex-1">{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
