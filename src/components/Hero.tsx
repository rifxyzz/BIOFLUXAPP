'use client';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050B18] via-[#0D1B2A] to-[#050B18]" />

      {/* Animated wave overlay */}
      <div className="absolute inset-0 opacity-30">
        <svg className="absolute bottom-0 w-[200%] h-64 animate-[wave-move_12s_linear_infinite]" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#00D4FF" fillOpacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
        <svg className="absolute bottom-0 w-[200%] h-64 animate-[wave-move_8s_linear_infinite_reverse]" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#7C3AED" fillOpacity="0.1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#00D4FF] rounded-full opacity-50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#00D4FF]/10 border border-[#00D4FF]/30 rounded-full px-4 py-2 text-[#00D4FF] text-sm mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 bg-[#00D4FF] rounded-full animate-pulse" />
          Powered by BNB Chain
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight">
          Science Meets
          <span className="block bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FF88] bg-clip-text text-transparent mt-2">
            Web3
          </span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Kirim dana riset ke seluruh dunia dalam <span className="text-[#00D4FF] font-semibold">3 detik</span>, biaya <span className="text-[#00FF88] font-semibold">$0.01</span>.
          AI mencocokkan peneliti dengan investor. Data genomik aman dengan Zero-Knowledge Proof.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ConnectButton />
          <a
            href="#matcher"
            className="px-8 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all duration-300 hover:border-[#00D4FF]/50"
          >
            Explore Research
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
          <div className="glass-card rounded-2xl p-6">
            <div className="text-3xl font-bold text-[#00D4FF] mb-2">$0.01</div>
            <div className="text-sm text-gray-400">Transfer Fee</div>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <div className="text-3xl font-bold text-[#7C3AED] mb-2">3 sec</div>
            <div className="text-sm text-gray-400">Global Payment</div>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <div className="text-3xl font-bold text-[#00FF88] mb-2">ZKP</div>
            <div className="text-sm text-gray-400">Privacy First</div>
          </div>
        </div>
      </div>
    </section>
  );
}
