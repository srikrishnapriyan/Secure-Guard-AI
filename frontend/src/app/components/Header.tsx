import { Shield, Lock } from 'lucide-react';

export function Header() {
  return (
    <header className="w-full border-b border-blue-500/20 bg-slate-950/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Shield className="size-8 text-blue-400" />
            <Lock className="size-4 text-purple-400 absolute -top-1 -right-1" />
          </div>
          <div>
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              SecureGuard AI
            </h1>
            <p className="text-xs text-gray-400"></p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <div className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400">System Active</span>
          </div>
        </div>
      </div>
    </header>
  );
}
