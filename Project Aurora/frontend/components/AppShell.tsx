'use client';

import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showShell = pathname !== '/';

  if (!showShell) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#050816] px-4 py-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />
        <div className="flex-1 space-y-6">
          <TopNav />
          {children}
        </div>
      </div>
    </div>
  );
}
