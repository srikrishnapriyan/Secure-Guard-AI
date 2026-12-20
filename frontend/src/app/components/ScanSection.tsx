import { useState } from 'react';
import { Search, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface ScanSectionProps {
  onScan: (url: string) => void;
  isScanning: boolean;
}

export function ScanSection({ onScan, isScanning }: ScanSectionProps) {
  const [url, setUrl] = useState('');

  const handleScan = () => {
    if (url.trim()) {
      onScan(url);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isScanning) {
      handleScan();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-12">
      <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl p-8 shadow-2xl">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 animate-pulse" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Shield className="size-8 text-blue-400" />
            <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">
              Scan URL for Threats
            </h2>
          </div>
          
          <p className="text-center text-gray-400 text-sm mb-6">
            Enter any URL to analyze potential phishing threats and security risks
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Input
                type="text"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isScanning}
                className="h-14 pl-12 pr-4 rounded-xl border-2 border-slate-700 bg-slate-950/50 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-500" />
            </div>
            <Button
              onClick={handleScan}
              disabled={isScanning || !url.trim()}
              className="h-14 px-8 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isScanning ? (
                <>
                  <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Scanning...
                </>
              ) : (
                <>
                  <Shield className="size-5 mr-2" />
                  Scan Now
                </>
              )}
            </Button>
          </div>

          {/* Glassmorphism decorative elements */}
          <div className="absolute -top-10 -right-10 size-32 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 size-32 bg-purple-500/20 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  );
}
