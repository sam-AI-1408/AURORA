import { Area, Bar, Line, Pie, ResponsiveContainer, AreaChart, BarChart, LineChart, PieChart, Pie as PieSlice, Cell, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ShieldCheck, AlertCircle, CalendarDays, Cpu, MessageSquare, Rocket, Search } from 'lucide-react';
import Link from 'next/link';

const trendData = [
  { name: 'Mon', threats: 30, resolved: 18 },
  { name: 'Tue', threats: 48, resolved: 35 },
  { name: 'Wed', threats: 65, resolved: 42 },
  { name: 'Thu', threats: 58, resolved: 50 },
  { name: 'Fri', threats: 73, resolved: 55 },
  { name: 'Sat', threats: 83, resolved: 61 },
  { name: 'Sun', threats: 95, resolved: 73 },
];

const distributionData = [
  { name: 'Critical', value: 28 },
  { name: 'High', value: 22 },
  { name: 'Medium', value: 30 },
  { name: 'Low', value: 20 },
];

const COLORS = ['#FF4D4F', '#FF7A45', '#FFA940', '#22C55E'];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#050816] px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-soft backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-aurora-300">SOC Dashboard</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">Threat Operations Command</h1>
            </div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300">
              <ShieldCheck className="h-4 w-4 text-aurora-300" />
              Active defenses engaged
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { title: 'Total Alerts', value: '1,542', accent: 'bg-aurora-500/10', icon: AlertCircle },
              { title: 'Critical', value: '112', accent: 'bg-red-500/10', icon: AlertCircle },
              { title: 'High', value: '276', accent: 'bg-orange-400/10', icon: AlertCircle },
              { title: 'Medium', value: '482', accent: 'bg-yellow-400/10', icon: AlertCircle },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[2rem] border border-white/10 bg-[#111827]/80 p-6 shadow-glow transition hover:-translate-y-0.5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{item.title}</p>
                      <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
                    </div>
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl ${item.accent} text-white/80`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div className="grid gap-6">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Threat Trend</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Weekly attack surface</h2>
                </div>
                <span className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">Live</span>
              </div>
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                    <Line type="monotone" dataKey="threats" stroke="#5b4ced" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Threat Distribution</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Severity breakdown</h3>
                  </div>
                  <div className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">Realtime</div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <PieSlice data={distributionData} dataKey="value" innerRadius={58} outerRadius={90} paddingAngle={4} cornerRadius={10}>
                        {distributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </PieSlice>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl">
                <div className="mb-4">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Pulse</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Incident overview</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'New investigations', value: '18', icon: Rocket },
                    { label: 'Open alerts', value: '74', icon: MessageSquare },
                    { label: 'Policy matches', value: '1.2k', icon: Search },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center justify-between rounded-3xl bg-[#111827]/80 px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-aurora-500/10 text-aurora-300">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm text-slate-400">{item.label}</p>
                            <p className="mt-1 text-lg font-semibold text-white">{item.value}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">Secure</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Device Security</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Endpoint health</h3>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-200">Stable</span>
              </div>
              <div className="grid gap-4 rounded-3xl bg-[#0d1728]/80 p-4">
                {[
                  { label: 'Firewall', status: 'Enabled' },
                  { label: 'OS update', status: 'Pending' },
                  { label: 'Disk encryption', status: 'Active' },
                  { label: 'Antivirus', status: 'Live' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-950/80 px-4 py-3">
                    <span className="text-sm text-slate-300">{item.label}</span>
                    <span className="text-sm text-white/90">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Recent alerts</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Latest security events</h3>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">Updated</span>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Suspicious URL access', details: 'Phishing detection on external link', severity: 'Critical' },
                  { title: 'Privileged account anomaly', details: 'Unusual login from new region', severity: 'High' },
                  { title: 'Malware signature match', details: 'Detected Trojan file on host', severity: 'Medium' },
                ].map((alert) => (
                  <div key={alert.title} className="rounded-3xl border border-white/10 bg-[#111827]/80 px-4 py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-white">{alert.title}</p>
                        <p className="mt-1 text-sm text-slate-400">{alert.details}</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-sm ${alert.severity === 'Critical' ? 'bg-red-500/10 text-red-300' : alert.severity === 'High' ? 'bg-orange-400/10 text-orange-300' : 'bg-yellow-400/10 text-yellow-300'}`}>
                        {alert.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
