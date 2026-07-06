'use client';

import Link from 'next/link';
import { Bell, ChevronRight, UserCircle2 } from 'lucide-react';

export default function TopNav() {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[2rem] border border-white/10 bg-[#0b1322]/90 px-6 py-4 shadow-soft backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-aurora-500 to-sky-400 text-white shadow-glow">
          <span className="text-lg font-bold">A</span>
        </div>
        <div>
          <p className="text-sm text-slate-400">Welcome back, analyst</p>
          <p className="text-lg font-semibold text-white">Aurora security operations</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="inline-flex h-11 items-center rounded-3xl border border-white/10 bg-white/5 px-4 text-sm text-slate-200 transition hover:bg-white/10">
          <Bell className="mr-2 h-4 w-4" /> Notifications
        </button>
        <Link href="/profile" className="inline-flex items-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/10">
          <UserCircle2 className="h-5 w-5" /> Profile
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
