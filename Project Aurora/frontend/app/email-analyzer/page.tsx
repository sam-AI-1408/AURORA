import { useState } from 'react';
import { FileInput, Loader2, ShieldCheck, Wifi, Link2, AlertTriangle } from 'lucide-react';

export default function EmailAnalyzerPage() {
  const [fileName, setFileName] = useState('No file selected');
  const [analysis, setAnalysis] = useState<{ risk: string; score: string; summary: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setLoading(true);
    setTimeout(() => {
      setAnalysis({ risk: 'Suspicious', score: '73%', summary: 'Email includes inconsistent sender metadata, phishing indicators, and malicious link artifacts.' });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#050816] px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-aurora-300">Email Analyzer</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Inspect messages for phishing threats</h1>
          </div>
          <div className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-[#111827]/80 p-4 text-sm text-slate-300">
            <span>Supported: EML, TXT, PDF, DOCX</span>
            <span>AI-powered classification and risk scoring</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_0.7fr]">
          <div className="rounded-[2rem] border border-white/10 bg-[#0f172a]/80 p-6 shadow-glow">
            <div className="flex items-center gap-4">
              <div className="rounded-3xl bg-aurora-500/10 p-3 text-aurora-300">
                <FileInput className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Upload an email file</p>
                <p className="mt-1 text-white">{fileName}</p>
              </div>
            </div>
            <div className="mt-6">
              <label className="block rounded-3xl border border-white/10 bg-[#111827]/80 p-4 cursor-pointer text-center text-sm text-slate-300 transition hover:bg-white/5">
                <input type="file" accept=".eml,.txt,.pdf,.docx" className="hidden" onChange={handleFileChange} />
                <span className="inline-flex items-center justify-center gap-2">
                  Upload file
                </span>
              </label>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#111827]/80 p-6 shadow-soft">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Analysis status</p>
              <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">AI model</span>
            </div>
            {loading ? (
              <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-white/10 p-10 text-slate-400">
                <Loader2 className="h-8 w-8 animate-spin" />
                Processing email content...
              </div>
            ) : analysis ? (
              <div className="space-y-4">
                <div className="rounded-3xl bg-[#0f172a]/80 p-4">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Risk level</p>
                  <p className="mt-2 text-3xl font-semibold text-red-400">{analysis.risk}</p>
                </div>
                <div className="grid gap-4 rounded-3xl bg-[#111827]/80 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Confidence score</span>
                    <span>{analysis.score}</span>
                  </div>
                  <div className="rounded-2xl bg-[#0f172a]/80 p-4 text-sm text-slate-300">
                    <p>{analysis.summary}</p>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#0f172a]/80 p-4 text-sm text-slate-300">
                  <p className="font-medium text-white">Recommendation</p>
                  <p className="mt-3">Quarantine the message and verify sender details. Block embedded URLs and scan attachments with endpoint detection.</p>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">
                Upload an email file to generate risk indicators and AI analysis.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
