'use client';
import { useState } from 'react';

interface TrialStatus {
  study: string;
  status: string;
  phase: string;
  trigger: boolean;
}

export default function OracleTrigger() {
  const [studyQuery, setStudyQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [trialStatus, setTrialStatus] = useState<TrialStatus | null>(null);

  const handleCheck = async () => {
    if (!studyQuery.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/clinical-trials?q=${encodeURIComponent(studyQuery)}`);
      const data = await response.json();
      setTrialStatus(data.status || null);
    } catch (error) {
      console.error('Check error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="oracle" className="relative py-32 px-6 bg-gradient-to-b from-[#0D1B2A] to-[#050B18]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#00FF88]/10 border border-[#00FF88]/30 rounded-full px-4 py-2 text-[#00FF88] text-sm mb-6">
            <span>⚡</span>
            Smart Contract Oracle
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Celengan <span className="bg-gradient-to-r from-[#00FF88] to-[#00D4FF] bg-clip-text text-transparent">Ajaib</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Dana dikunci di Smart Contract BNB Chain. Ketika riset selesai (verified by ClinicalTrials.gov), dana otomatis cair ke peneliti dalam 3 detik.
          </p>
        </div>

        {/* How it works */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-white mb-2">1. Lock Funds</h3>
            <p className="text-gray-400 text-sm">Investor mengunci $50K-$200K di Smart Contract BNB Chain</p>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-4xl mb-4">🔬</div>
            <h3 className="text-xl font-bold text-white mb-2">2. Research</h3>
            <p className="text-gray-400 text-sm">Peneliti bekerja. Oracle memantau progress via ClinicalTrials.gov API</p>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-white mb-2">3. Auto Release</h3>
            <p className="text-gray-400 text-sm">Status "COMPLETED" → Oracle trigger → Dana cair otomatis</p>
          </div>
        </div>

        {/* Live checker */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 border-2 border-[#00FF88]/20">
            <h3 className="text-2xl font-bold text-white mb-6">🔍 Live Oracle Checker</h3>

            <div className="flex gap-4 mb-6">
              <input
                type="text"
                value={studyQuery}
                onChange={(e) => setStudyQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
                placeholder="Masukkan nama riset atau obat: Pembrolizumab, CAR-T, mRNA vaccine..."
                className="flex-1 bg-[#0D1B2A] border border-white/10 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#00FF88] transition"
              />
              <button
                onClick={handleCheck}
                disabled={loading}
                className="px-8 py-4 bg-gradient-to-r from-[#00FF88] to-[#10B981] text-[#050B18] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] transition-all disabled:opacity-50"
              >
                {loading ? 'Checking...' : 'Check Status'}
              </button>
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="inline-block w-12 h-12 border-4 border-[#00FF88] border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-400 mt-4">Querying ClinicalTrials.gov...</p>
              </div>
            )}

            {!loading && trialStatus && (
              <div className="bg-[#0D1B2A] rounded-xl p-6 border border-white/10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">{trialStatus.study}</h4>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        trialStatus.status === 'COMPLETED'
                          ? 'bg-[#00FF88]/20 text-[#00FF88] border border-[#00FF88]/30'
                          : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                      }`}>
                        {trialStatus.status}
                      </span>
                      <span className="px-3 py-1 bg-[#7C3AED]/20 text-[#7C3AED] border border-[#7C3AED]/30 rounded-full text-xs font-semibold">
                        {trialStatus.phase}
                      </span>
                    </div>
                  </div>
                  {trialStatus.trigger && (
                    <div className="text-4xl animate-pulse">✅</div>
                  )}
                </div>

                {trialStatus.trigger && (
                  <div className="mt-6 p-4 bg-[#00FF88]/10 border border-[#00FF88]/30 rounded-lg">
                    <div className="text-[#00FF88] font-mono text-sm">
                      <div className="mb-2">🚀 Oracle Signal Generated:</div>
                      <pre className="text-xs overflow-x-auto">
{`{
  "trigger_blockchain": true,
  "status": "COMPLETED",
  "action": "RELEASE_FUNDS"
}`}
                      </pre>
                    </div>
                    <div className="mt-4 text-sm text-gray-400">
                      ⚡ Smart Contract akan mencairkan dana dalam <span className="text-[#00FF88] font-bold">3 detik</span>
                    </div>
                  </div>
                )}

                {!trialStatus.trigger && (
                  <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <div className="text-yellow-500 text-sm">
                      ⏳ Riset masih berjalan. Dana tetap terkunci di Smart Contract sampai status berubah menjadi COMPLETED.
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
