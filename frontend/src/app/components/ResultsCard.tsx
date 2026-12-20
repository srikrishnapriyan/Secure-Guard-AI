import { Link, Calendar, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { RiskScoreCircle } from './RiskScoreCircle';
import { Badge } from './ui/badge';

interface ScanResult {
  url: string;
  riskScore: number;
  domainAge: string;
  isOnBlocklist: boolean;
  sslValid: boolean;
  suspiciousPatterns: string[];
}

interface ResultsCardProps {
  result: ScanResult;
}

export function ResultsCard({ result }: ResultsCardProps) {
  const isHighRisk = result.riskScore >= 70;
  const isMediumRisk = result.riskScore >= 40 && result.riskScore < 70;

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      {/* Alert Banner */}
      {isHighRisk && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-gradient-to-r from-red-500/10 to-rose-600/10 backdrop-blur-sm p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="size-6 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-red-400 mb-1">⚠️ High Risk Detected</h4>
              <p className="text-sm text-gray-300">
                This URL shows strong indicators of being a phishing site. Do not enter sensitive information.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Risk Score - Left Column */}
          <div className="flex flex-col items-center justify-center lg:border-r lg:border-slate-700/50">
            <RiskScoreCircle score={result.riskScore} />
          </div>

          {/* Details - Middle & Right Columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* URL Info */}
            <div className="rounded-xl border border-slate-700/50 bg-slate-950/50 p-4">
              <div className="flex items-start gap-3">
                <Link className="size-5 text-blue-400 flex-shrink-0 mt-1" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-400 mb-1">Scanned URL</div>
                  <div className="text-sm text-white break-all font-mono">{result.url}</div>
                </div>
              </div>
            </div>

            {/* Grid of Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Domain Age */}
              <div className="rounded-xl border border-slate-700/50 bg-slate-950/50 p-4">
                <div className="flex items-start gap-3">
                  <Calendar className="size-5 text-purple-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Domain Age</div>
                    <div className="text-white">{result.domainAge}</div>
                  </div>
                </div>
              </div>

              {/* Blocklist Status */}
              <div className="rounded-xl border border-slate-700/50 bg-slate-950/50 p-4">
                <div className="flex items-start gap-3">
                  <Shield className="size-5 text-emerald-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Blocklist Status</div>
                    <Badge variant={result.isOnBlocklist ? "destructive" : "default"}
                      className={result.isOnBlocklist 
                        ? "bg-red-500/20 text-red-400 border-red-500/30" 
                        : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"}>
                      {result.isOnBlocklist ? "Listed" : "Clean"}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* SSL Certificate */}
              <div className="rounded-xl border border-slate-700/50 bg-slate-950/50 p-4">
                <div className="flex items-start gap-3">
                  {result.sslValid ? (
                    <CheckCircle className="size-5 text-emerald-400 flex-shrink-0 mt-1" />
                  ) : (
                    <AlertTriangle className="size-5 text-red-400 flex-shrink-0 mt-1" />
                  )}
                  <div>
                    <div className="text-xs text-gray-400 mb-1">SSL Certificate</div>
                    <Badge variant={result.sslValid ? "default" : "destructive"}
                      className={result.sslValid 
                        ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" 
                        : "bg-red-500/20 text-red-400 border-red-500/30"}>
                      {result.sslValid ? "Valid" : "Invalid"}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Detection Info */}
              <div className="rounded-xl border border-slate-700/50 bg-slate-950/50 p-4">
                <div className="flex items-start gap-3">
                  <Shield className="size-5 text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Threat Level</div>
                    <Badge 
                      className={
                        isHighRisk 
                          ? "bg-red-500/20 text-red-400 border-red-500/30"
                          : isMediumRisk
                          ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                          : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      }>
                      {isHighRisk ? "Critical" : isMediumRisk ? "Warning" : "Safe"}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Suspicious Patterns */}
            {result.suspiciousPatterns.length > 0 && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="size-5 text-amber-400 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="text-sm text-amber-400 mb-2">Suspicious Patterns Detected</div>
                    <ul className="space-y-1">
                      {result.suspiciousPatterns.map((pattern, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                          <span className="text-amber-400">•</span>
                          <span>{pattern}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
