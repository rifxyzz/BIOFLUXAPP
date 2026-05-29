'use client';
import { useState } from 'react';

interface Researcher {
  name: string;
  institution: string;
  papers: number;
  topic: string;
}

export default function Matcher() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [researchers, setResearchers] = useState<Researcher[]>([]);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      setResearchers(data.researchers || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="matcher" className="relative py-32 px-6 bg-[#050B18]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#7C3AED]/10 border border-[#7C3AED]/30 rounded-full px-4 py-2 text-[#7C3AED] text-sm mb-6">
            <span>🤖</span>
            AI-Powered Matching
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Tinder untuk <span className="bg-gradient-to-r from-[#7C3AED] to-[#00D4FF] bg-clip-text text-transparent">Ilmu Pengetahuan</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Cari peneliti berdasarkan topik riset. AI kami menganalisis 36 juta paper ilmiah dari PubMed dan GenBank untuk menemukan match terbaik.
          </p>
        </div>

        {/* Search interface */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="glass-card rounded-2xl p-8">
            <div className="flex gap-4">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Cari topik riset: Cancer, Genomics, CRISPR, Immunotherapy..."
                className="flex-1 bg-[#0D1B2A] border border-white/10 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#00D4FF] transition"
              />
              <button
                onClick={handleSearch}
                disabled={loading}
                className="px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all disabled:opacity-50"
              >
                {loading ? '🔍 Searching...' : '🔍 Search'}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {['Cancer', 'Genomics', 'CRISPR', 'Immunotherapy', 'Stem Cell'].map((topic) => (
                <button
                  key={topic}
                  onClick={() => {
                    setQuery(topic);
                    setTimeout(() => handleSearch(), 100);
                  }}
                  className="px-4 py-2 bg-[#0D1B2A] border border-white/10 rounded-lg text-sm text-gray-400 hover:text-[#00D4FF] hover:border-[#00D4FF]/50 transition"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {loading && (
          <div className="text-center">
            <div className="inline-block w-12 h-12 border-4 border-[#00D4FF] border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400 mt-4">Menganalisis database PubMed & GenBank...</p>
          </div>
        )}

        {!loading && researchers.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchers.map((researcher, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] rounded-full flex items-center justify-center text-2xl">
                    👨‍🔬
                  </div>
                  <div className="text-xs text-gray-500 bg-[#0D1B2A] px-3 py-1 rounded-full">
                    {researcher.papers} papers
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00D4FF] transition">
                  {researcher.name}
                </h3>
                <p className="text-sm text-gray-400 mb-3">{researcher.institution}</p>
                <div className="inline-block px-3 py-1 bg-[#7C3AED]/20 border border-[#7C3AED]/30 rounded-full text-xs text-[#7C3AED]">
                  {researcher.topic}
                </div>

                <button className="mt-4 w-full py-2 bg-[#0D1B2A] border border-white/10 rounded-lg text-sm text-white hover:bg-[#00D4FF]/10 hover:border-[#00D4FF]/50 transition">
                  Connect & Fund
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && researchers.length === 0 && query && (
          <div className="text-center text-gray-500">
            <p>Tidak ada hasil. Coba kata kunci lain.</p>
          </div>
        )}
      </div>
    </section>
  );
}
