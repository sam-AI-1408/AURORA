import { useState } from 'react';
import { Link2, ShieldCheck, Globe, AlertTriangle } from 'lucide-react';

export default function URLAnalyzerPage() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<{ reputation: string; risk: string; details: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const analyze = () => {
    if (!url) return;
    setLoading(true);
    setTimeout(() => {
      setResult({ reputation: 'Malicious', risk: 'High', details: 'Detected URL reputation issues, unsafe redirect chain, and phishing characteristics from third-party sources.' });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#050816] px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-aurora-300">URL Analyzer</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Validate links and reputation instantly</h1>
          </div>
          <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-[#111827]/80 px-4 py-3 text-sm text-slate-300">
            <Globe className="h-4 w-4 text-aurora-300" />
            URL threat scoring with API integrations
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_0.7fr]">
          <div className="rounded-[2rem] border border-white/10 bg-[#0f172a]/80 p-6 shadow-glow">
            <label className="block text-sm uppercase tracking-[0.35em] text-slate-400">Paste a suspicious URL</label>
            <div className="mt-4 flex gap-3">
              <input
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://example.com/suspicious"
                className="min-w-0 flex-1 rounded-3xl border border-white/10 bg-[#111827]/90 px-4 py-4 text-white outline-none transition focus:border-aurora-400"
              />
              <button onClick={analyze} className="rounded-3xl bg-aurora-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-aurora-400">
                Analyze
              </button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { label: 'WHOIS', icon: Globe },
                { label: 'Safe Browsing', icon: ShieldCheck },
                { label: 'Reputation', icon: Link2 },
                { label: 'PhishTank', icon: AlertTriangle },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5">
                    <div className="flex items-center gap-3 text-slate-200">
                      <Icon className="h-5 w-5 text-aurora-300" />
                      <p className="font-semibold">{item.label}</p>
                    </div>
                    <p className="mt-3 text-sm text-slate-400">Connected API insights for URL risk detection.</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#111827]/80 p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Threat output</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Realtime URL verdict</h3>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">Powered by AI</span>
            </div>
            {loading ? (
              <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">
                Scanning URL reputation and metadata...
              </div>
            ) : result ? (
              <div className="space-y-4">
                <div className="rounded-3xl bg-[#0f172a]/80 p-5">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Reputation</p>
                  <p className="mt-3 text-3xl font-semibold text-red-400">{result.reputation}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Risk level</span>
                    <span className="text-white">{result.risk}</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{result.details}</p>
                </div>
                <div className="rounded-3xl bg-[#0f172a]/80 p-5 text-sm text-slate-300">
                  <p className="font-medium text-white">Actionable recommendation</p>
                  <p className="mt-3">Block or quarantine the URL. Verify the redirect chain and inspect associated IP reputation before allowing access.</p>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">
                Submit a URL to analyze threats, reputation, and phishing indicators.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
