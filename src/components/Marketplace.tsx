'use client';

export default function Marketplace() {
  const listings = [
    {
      id: 1,
      title: 'Breast Cancer Genomic Dataset',
      samples: 5000,
      price: '0.5 BNB',
      seller: '0x742d...3a9f',
      verified: true,
      category: 'Oncology',
    },
    {
      id: 2,
      title: 'COVID-19 Antibody Response Data',
      samples: 12000,
      price: '1.2 BNB',
      seller: '0x8f3c...7b2e',
      verified: true,
      category: 'Immunology',
    },
    {
      id: 3,
      title: 'CRISPR Gene Editing Results',
      samples: 3500,
      price: '0.8 BNB',
      seller: '0x1a5d...9c4f',
      verified: true,
      category: 'Gene Therapy',
    },
    {
      id: 4,
      title: 'Alzheimer\'s Patient Brain Scans',
      samples: 8000,
      price: '1.5 BNB',
      seller: '0x6e2b...4d8a',
      verified: true,
      category: 'Neurology',
    },
    {
      id: 5,
      title: 'Stem Cell Differentiation Data',
      samples: 4200,
      price: '0.7 BNB',
      seller: '0x9c7f...2e1b',
      verified: true,
      category: 'Regenerative Med',
    },
    {
      id: 6,
      title: 'Diabetes Metabolic Profiles',
      samples: 6500,
      price: '0.9 BNB',
      seller: '0x3d8a...5f6c',
      verified: true,
      category: 'Endocrinology',
    },
  ];

  return (
    <section id="marketplace" className="relative py-32 px-6 bg-[#050B18]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#00D4FF]/10 border border-[#00D4FF]/30 rounded-full px-4 py-2 text-[#00D4FF] text-sm mb-6">
            <span>🔒</span>
            Zero-Knowledge Proof
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Data <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">Marketplace</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Jual data genomik dan riset medis tanpa membocorkan isi data. Pembeli bisa verifikasi keaslian data dengan Zero-Knowledge Proof sebelum membeli.
          </p>
        </div>

        {/* ZKP Explanation */}
        <div className="max-w-4xl mx-auto mb-16 glass-card rounded-2xl p-8 border-l-4 border-[#00D4FF]">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <span>🛡️</span>
            Bagaimana ZKP Bekerja?
          </h3>
          <div className="space-y-3 text-gray-300">
            <p>
              <span className="text-[#00D4FF] font-semibold">1. Peneliti upload data</span> → Data di-encrypt dan hash-nya disimpan di blockchain
            </p>
            <p>
              <span className="text-[#7C3AED] font-semibold">2. Pembeli minta proof</span> → Sistem generate Zero-Knowledge Proof yang membuktikan data valid tanpa membuka isi data
            </p>
            <p>
              <span className="text-[#00FF88] font-semibold">3. Transaksi selesai</span> → Setelah pembayaran, pembeli dapat akses ke data asli. Peneliti dapat bayaran langsung.
            </p>
          </div>
          <div className="mt-6 p-4 bg-[#00D4FF]/10 rounded-lg">
            <p className="text-sm text-[#00D4FF]">
              💡 <strong>Privasi terjaga:</strong> Data genomik pasien tetap anonim. Hanya metadata dan proof yang publik di blockchain.
            </p>
          </div>
        </div>

        {/* Marketplace grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="px-3 py-1 bg-[#7C3AED]/20 border border-[#7C3AED]/30 rounded-full text-xs text-[#7C3AED] font-semibold">
                  {listing.category}
                </div>
                {listing.verified && (
                  <div className="flex items-center gap-1 text-[#00FF88] text-xs">
                    <span>✓</span>
                    <span>ZKP Verified</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00D4FF] transition">
                {listing.title}
              </h3>

              {/* Stats */}
              <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <span>📊</span>
                  <span>{listing.samples.toLocaleString()} samples</span>
                </div>
              </div>

              {/* Seller */}
              <div className="flex items-center gap-2 mb-4 text-xs text-gray-500">
                <span>👤</span>
                <span className="font-mono">{listing.seller}</span>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Price</div>
                  <div className="text-2xl font-bold text-[#00D4FF]">{listing.price}</div>
                </div>
                <button className="px-6 py-2 bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] transition-all">
                  Buy Now
                </button>
              </div>

              {/* ZKP Badge */}
              <div className="mt-4 p-3 bg-[#00FF88]/5 border border-[#00FF88]/20 rounded-lg">
                <div className="flex items-center gap-2 text-xs text-[#00FF88]">
                  <span>🔒</span>
                  <span>Data encrypted with ZKP. Preview proof available before purchase.</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white font-bold rounded-xl hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all text-lg">
            List Your Data
          </button>
          <p className="text-gray-500 text-sm mt-4">Earn passive income from your research data</p>
        </div>
      </div>
    </section>
  );
}
