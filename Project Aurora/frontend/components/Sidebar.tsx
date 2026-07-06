'use client';

import Link from 'next/link';
import { AlertTriangle, Cpu, FileSearch, Globe, MessageSquare, ShieldCheck, Settings, User, Zap } from 'lucide-react';

const navigation = [
  { label: 'Dashboard', href: '/dashboard', icon: ShieldCheck },
  { label: 'Email Analyzer', href: '/email-analyzer', icon: FileSearch },
  { label: 'URL Analyzer', href: '/url-analyzer', icon: Globe },
  { label: 'AI Assistant', href: '/ai-assistant', icon: MessageSquare },
  { label: 'Device Security', href: '/device-security', icon: Cpu },
  { label: 'Threat Intelligence', href: '/threat-intelligence', icon: Zap },
  { label: 'Incident Reports', href: '/incident-reports', icon: AlertTriangle },
  { label: 'Alerts', href: '/alerts', icon: AlertTriangle },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 flex-col gap-6 rounded-[2rem] border border-white/10 bg-[#0a1221]/95 p-6 text-slate-200 shadow-soft lg:flex">
      <div className="space-y-2">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-aurora-500 to-sky-400 text-white shadow-glow">
          A
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-aurora-300">Aurora</p>
          <p className="text-lg font-semibold text-white">Cyber Defense</p>
        </div>
      </div>
      <div className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-3xl border border-white/5 bg-white/5 px-4 py-3 text-sm transition hover:bg-slate-900/90 hover:text-white">
              <Icon className="h-4 w-4 text-aurora-300" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="mt-auto rounded-3xl border border-white/10 bg-[#111827]/80 p-5 text-sm text-slate-300">
        <p className="font-semibold text-white">Secure operations</p>
        <p className="mt-2 text-xs text-slate-400">Your data is protected by adaptive AI rules and SOC automation.</p>
      </div>
    </aside>
  );
}
