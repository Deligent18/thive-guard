'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

interface SchoolRisk {
  school_id: string;
  school_name: string;
  district: string;
  risk_score: number;
  risk_level: string;
  predicted_attendance_drop: number;
  main_threat: string;
  recommendation: string;
  lat: number;
  lon: number;
  last_updated: string;
}

// Dynamic map import
const RiskMap = dynamic(() => import('../components/RiskMap'), { ssr: false });

export default function Dashboard() {
  const [risks, setRisks] = useState<SchoolRisk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/risks')
      .then((res) => res.json())
      .then(setRisks)
      .catch((error) => console.error('Error fetching risks:', error))
      .finally(() => setLoading(false));
  }, []);

  const highRiskCount = risks.filter((r) => r.risk_level === 'High').length;
  const avgRisk = risks.length > 0 ? (risks.reduce((a, b) => a + b.risk_score, 0) / risks.length * 100).toFixed(1) : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-white text-xl">Loading ThriveGuard AI...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-slate-900 to-black text-white">
      <div className="max-w-7xl mx-auto p-6 md:p-8 lg:p-12">
        {/* Header */}
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
            ThriveGuard AI
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl">
            Real-time school climate-health risk predictions for Zimbabwe
          </p>
        </header>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 hover:bg-zinc-800/50 transition-all duration-300">
            <div className="text-zinc-500 text-sm font-mono uppercase tracking-wider mb-2">Schools Monitored</div>
            <div className="text-4xl lg:text-5xl font-black text-white">{risks.length}</div>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 hover:bg-zinc-800/50 transition-all duration-300">
            <div className="text-zinc-500 text-sm font-mono uppercase tracking-wider mb-2">High Risk</div>
            <div className="text-4xl lg:text-5xl font-black text-red-400">{highRiskCount}</div>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 hover:bg-zinc-800/50 transition-all duration-300">
            <div className="text-zinc-500 text-sm font-mono uppercase tracking-wider mb-2">Avg Risk</div>
            <div className="text-4xl lg:text-5xl font-black text-emerald-400">{avgRisk}%</div>
          </div>
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 hover:bg-zinc-800/50 transition-all duration-300">
            <div className="text-zinc-500 text-sm font-mono uppercase tracking-wider mb-2">Pred. Dropouts</div>
            <div className="text-4xl lg:text-5xl font-black text-orange-400">
              {risks.reduce((sum, r) => sum + r.predicted_attendance_drop, 0)}%
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Risk Table */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 mb-8">
              <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                Current School Risks
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800/50">
                      <th className="text-left py-4 pr-4 font-mono text-zinc-400">School</th>
                      <th className="text-left py-4 px-4 font-mono text-zinc-400 w-32">District</th>
                      <th className="text-left py-4 px-4 font-mono text-zinc-400 w-32">Risk</th>
                      <th className="text-left py-4 px-4 font-mono text-zinc-400 w-32">Dropout</th>
                      <th className="text-left py-4 px-4 font-mono text-zinc-400 w-48">Threat</th>
                      <th className="text-left py-4 px-4 font-mono text-zinc-400">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {risks.map((school) => (
                      <tr key={school.school_id} className="border-b border-zinc-800/30 hover:bg-zinc-800/30 transition-colors">
                        <td className="py-4 pr-4 font-semibold max-w-48 truncate">{school.school_name}</td>
                        <td className="py-4 px-4">{school.district}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            school.risk_level === 'High' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                            school.risk_level === 'Medium' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' :
                            'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}>
                            {school.risk_level}<br />
                            <span className="text-2xl font-black">{(school.risk_score * 100).toFixed(1)}%</span>
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono text-orange-400 font-bold">{school.predicted_attendance_drop}%</td>
                        <td className="py-4 px-4">{school.main_threat}</td>
                        <td className="py-4 px-4 text-emerald-400 font-medium">{school.recommendation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Risk Map */}
          <div>
            <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 sticky top-8">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                Live Risk Map
              </h2>
              <div className="h-96 lg:h-[520px] rounded-2xl overflow-hidden border border-zinc-700/50 bg-zinc-800/30">
                <RiskMap schools={risks} />
              </div>
              <p className="text-zinc-500 text-sm mt-4 text-center">
                Click markers for school details • Updated {new Date().toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
