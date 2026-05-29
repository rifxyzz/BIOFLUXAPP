'use client';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
          BioFlux
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <Link href="#features" className="hover:text-[#00D4FF] transition">Features</Link>
          <Link href="#matcher" className="hover:text-[#00D4FF] transition">AI Matcher</Link>
          <Link href="#oracle" className="hover:text-[#00D4FF] transition">Oracle</Link>
          <Link href="#marketplace" className="hover:text-[#00D4FF] transition">Marketplace</Link>
        </div>

        {/* Web3 Wallet Connection */}
        <ConnectButton />
      </div>
    </nav>
  );
}
