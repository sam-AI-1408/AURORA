import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050816] px-6 text-white">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-12 text-center shadow-soft backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.35em] text-aurora-300">Page not found</p>
        <h1 className="mt-6 text-5xl font-bold">404</h1>
        <p className="mt-4 text-slate-300">The page you are looking for doesn’t exist or has been moved.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-aurora-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-aurora-400">
          Return home
        </Link>
      </div>
    </main>
  );
}
