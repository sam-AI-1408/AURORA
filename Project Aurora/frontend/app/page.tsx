import Link from 'next/link';
import { ArrowRight, Cpu, Shield, Sparkles, Terminal, Users } from 'lucide-react';

const features = [
  {
    title: 'AI Threat Intelligence',
    description: 'Real-time detection, classification, and context for emerging threats.',
    icon: Cpu,
  },
  {
    title: 'Autonomous Response',
    description: 'Automated playbooks for containment, investigation, and remediation.',
    icon: Shield,
  },
  {
    title: 'SOC Command Center',
    description: 'Executive-grade dashboards for alerts, incidents, and risk posture.',
    icon: Users,
  },
  {
    title: 'Secure Analyst Workflow',
    description: 'AI assistant, URL/email analyzer, and incident reporting in one place.',
    icon: Terminal,
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-cyber-gradient px-6 py-8 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(108,99,255,0.28),transparent_30%)] blur-3xl" />
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:gap-16">
        <section className="relative z-10 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur">
              <Sparkles className="h-4 w-4 text-aurora-400" />
              AI-Driven SOC Platform for enterprise cyber defense
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-white md:text-6xl">Aurora: AI-Powered Autonomous Cyber Defense</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              Detect. Analyze. Protect. Empower your security operations with intelligent threat analysis, adaptive incident response, and a premium SOC experience.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/dashboard" className="inline-flex items-center rounded-full bg-aurora-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-aurora-400">
                Launch Console
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a href="#features" className="text-sm text-slate-300 transition hover:text-white">
                Explore features
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,229,255,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(108,99,255,0.16),transparent_30%)]" />
            <div className="relative grid gap-4">
              <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-glow">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>System status</span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-200">Online</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-[#111827]/80 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Active alerts</p>
                    <p className="mt-3 text-3xl font-semibold text-white">24</p>
                  </div>
                  <div className="rounded-3xl bg-[#111827]/80 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Threat score</p>
                    <p className="mt-3 text-3xl font-semibold text-white">78</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-glow">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Daily detections</p>
                  <p className="mt-4 text-4xl font-semibold text-white">1,248</p>
                  <p className="mt-2 text-sm text-slate-400">AI correlated events across endpoints</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-glow">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Analyst actions</p>
                  <p className="mt-4 text-4xl font-semibold text-white">3,742</p>
                  <p className="mt-2 text-sm text-slate-400">Workflows automated with Aurora policy engine</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="relative z-10 grid gap-8">
          <div className="grid gap-4 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-aurora-300">Built for Security Operations</p>
            <h2 className="text-4xl font-bold text-white md:text-5xl">Enterprise-grade capabilities for modern SOC teams</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="group rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 transition hover:-translate-y-1 hover:border-aurora-400/40 hover:bg-slate-900/90">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-aurora-500/10 text-aurora-300 transition group-hover:bg-aurora-500/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-8 xl:grid-cols-[0.7fr_0.3fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-soft backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Aurora architecture</p>
                <h3 className="mt-3 text-3xl font-semibold text-white">AI-first security workflow</h3>
              </div>
            </div>
            <div className="grid gap-4">
              {['Data ingestion', 'Threat analysis', 'Response automation', 'Continuous feedback'].map((label) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5">
                  <p className="text-base font-medium text-white">{label}</p>
                  <p className="mt-2 text-sm text-slate-400">Integrated telemetry, AI modeling, and adaptive SOC automation for security teams.</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-soft backdrop-blur-xl">
            <div className="text-sm uppercase tracking-[0.35em] text-slate-500">Quick launch</div>
            <div className="mt-6 grid gap-4">
              {['Dashboard', 'Email Analyzer', 'URL Analyzer', 'AI Assistant'].map((item) => (
                <div key={item} className="rounded-3xl bg-[#0E1729]/80 p-4 transition hover:bg-slate-900/90">
                  <p className="text-base font-semibold text-white">{item}</p>
                  <p className="mt-2 text-sm text-slate-400">Instant access to prioritized SOC workflows.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
