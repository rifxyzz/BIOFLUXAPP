export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Instant Global Payments',
      description: 'Transfer dana riset ke seluruh dunia dalam 3 detik dengan biaya flat $0.01. Tidak ada bank, tidak ada delay.',
      color: 'from-[#00D4FF] to-[#0EA5E9]',
      glow: 'shadow-[0_0_30px_rgba(0,212,255,0.3)]',
    },
    {
      icon: '🤖',
      title: 'AI Matcher',
      description: 'Seperti Tinder untuk ilmu pengetahuan. AI otomatis mencocokkan peneliti dengan investor dan data yang relevan.',
      color: 'from-[#7C3AED] to-[#A855F7]',
      glow: 'shadow-[0_0_30px_rgba(124,58,237,0.3)]',
    },
    {
      icon: '🔒',
      title: 'Zero-Knowledge Proof',
      description: 'Jual data genomik di marketplace tanpa membocorkan isi data. Privasi terjaga, transaksi tetap valid.',
      color: 'from-[#00FF88] to-[#10B981]',
      glow: 'shadow-[0_0_30px_rgba(0,255,136,0.3)]',
    },
  ];

  return (
    <section id="features" className="relative py-32 px-6 bg-gradient-to-b from-[#050B18] to-[#0D1B2A]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Kenapa <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">BioFlux</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Platform DeSci pertama yang menyelesaikan masalah funding dan data fragmentation dalam riset medis global.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card rounded-3xl p-8 hover:scale-105 transition-all duration-300 group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`text-6xl mb-6 inline-block p-4 rounded-2xl bg-gradient-to-br ${feature.color} ${feature.glow}`}>
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-[#00D4FF] group-hover:to-[#7C3AED] transition-all">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Problem statement */}
        <div className="mt-20 glass-card rounded-3xl p-10 border-l-4 border-[#00D4FF]">
          <h3 className="text-2xl font-bold text-white mb-4">🍭 Masalah yang Kami Selesaikan</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            Dokter di Indonesia menemukan cara mengobati kanker. Butuh dana dari investor Amerika.
            Tapi transfer uang butuh <span className="text-red-400 font-semibold">2 minggu</span> dan biaya <span className="text-red-400 font-semibold">Rp500.000</span>.
            Risetnya mati duluan.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Data riset juga tersebar di mana-mana — seperti puzzle 1000 keping yang kepingnya ada di 500 rumah berbeda.
            Tidak ada yang mengumpulkan, tidak ada yang bisa pakai bersama.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 text-[#00FF88]">
            <span className="text-2xl">✓</span>
            <span className="font-semibold">BioFlux menyelesaikan kedua masalah ini dengan blockchain + AI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
