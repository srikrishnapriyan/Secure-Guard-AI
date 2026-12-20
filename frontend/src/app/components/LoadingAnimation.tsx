import { Shield } from 'lucide-react';

export function LoadingAnimation() {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl p-12">
        <div className="flex flex-col items-center justify-center">
          <div className="relative mb-6">
            <div className="size-20 border-4 border-blue-500/20 rounded-full" />
            <div className="absolute inset-0 size-20 border-4 border-t-blue-500 rounded-full animate-spin" />
            <Shield className="absolute inset-0 m-auto size-8 text-blue-400" />
          </div>
          <h3 className="text-blue-400 mb-2">Analyzing URL</h3>
          <p className="text-gray-400 text-sm text-center">
            Checking domain reputation, SSL certificates, and threat databases...
          </p>
          <div className="flex gap-2 mt-6">
            <div className="size-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="size-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="size-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
