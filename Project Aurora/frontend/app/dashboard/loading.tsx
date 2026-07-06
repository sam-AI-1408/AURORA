export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050816] text-white">
      <div className="flex items-center gap-3 rounded-3xl bg-[#111827]/80 px-6 py-5 shadow-soft backdrop-blur-xl">
        <div className="h-4 w-4 animate-pulse rounded-full bg-aurora-300" />
        Loading dashboard...
      </div>
    </div>
  );
}
