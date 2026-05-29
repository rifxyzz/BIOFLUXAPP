import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Matcher from '@/components/Matcher';
import OracleTrigger from '@/components/OracleTrigger';
import Marketplace from '@/components/Marketplace';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050B18]">
      <Navbar />
      <Hero />
      <Features />
      <Matcher />
      <OracleTrigger />
      <Marketplace />

      {/* Footer */}
      <footer className="relative py-16 px-6 bg-[#0D1B2A] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent mb-4">
                BioFlux
              </h3>
              <p className="text-gray-400 mb-4">
                Platform DeSci yang menghubungkan peneliti medis dengan investor global menggunakan blockchain dan AI.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#00D4FF]/20 rounded-full flex items-center justify-center transition">
                  <span className="text-xl">𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#00D4FF]/20 rounded-full flex items-center justify-center transition">
                  <span className="text-xl">📱</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 hover:bg-[#00D4FF]/20 rounded-full flex items-center justify-center transition">
                  <span className="text-xl">💬</span>
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" className="hover:text-[#00D4FF] transition">Features</a></li>
                <li><a href="#matcher" className="hover:text-[#00D4FF] transition">AI Matcher</a></li>
                <li><a href="#oracle" className="hover:text-[#00D4FF] transition">Smart Contract</a></li>
                <li><a href="#marketplace" className="hover:text-[#00D4FF] transition">Marketplace</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#00D4FF] transition">Documentation</a></li>
                <li><a href="#" className="hover:text-[#00D4FF] transition">Whitepaper</a></li>
                <li><a href="#" className="hover:text-[#00D4FF] transition">API</a></li>
                <li><a href="#" className="hover:text-[#00D4FF] transition">Support</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 BioFlux. Powered by BNB Chain.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <a href="#" className="hover:text-[#00D4FF] transition">Privacy Policy</a>
              <a href="#" className="hover:text-[#00D4FF] transition">Terms of Service</a>
              <a href="#" className="hover:text-[#00D4FF] transition">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
