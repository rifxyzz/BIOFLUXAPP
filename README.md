# BioFlux — DeSci Platform on BNB Chain

A decentralized science (DeSci) platform that connects medical researchers with global investors using blockchain and AI.

## 🌟 Features

- **⚡ Instant Global Payments**: Transfer research funds worldwide in 3 seconds with $0.01 flat fee
- **🤖 AI Matcher**: AI-powered matching between researchers and investors using PubMed/GenBank data
- **🔒 Zero-Knowledge Proof Marketplace**: Sell genomic data without revealing sensitive information
- **⚡ Smart Contract Oracle**: Automated fund release based on research milestones verified by ClinicalTrials.gov

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- WalletConnect Project ID (get one at https://cloud.walletconnect.com)

### Installation

1. Install dependencies (already done):
```bash
npm install
```

2. Configure environment variables:

Edit `.env.local` and add your WalletConnect Project ID:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

3. Run the development server:

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Web3**: wagmi v2 + viem + RainbowKit
- **Blockchain**: BNB Chain (BSC)
- **APIs**: 
  - PubMed/Europe PMC (researcher matching)
  - ClinicalTrials.gov (oracle triggers)
  - NCBI GenBank (genomic data)
  - OpenFDA (drug approval data)

## 📁 Project Structure

```
bioflux-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── search/route.ts          # PubMed API proxy
│   │   │   └── clinical-trials/route.ts # ClinicalTrials.gov proxy
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── providers.tsx                # Web3 providers
│   │   └── globals.css
│   ├── components/
│   │   ├── Navbar.tsx                   # Navigation + wallet connect
│   │   ├── Hero.tsx                     # Landing hero section
│   │   ├── Features.tsx                 # Feature cards
│   │   ├── Matcher.tsx                  # AI researcher matcher
│   │   ├── OracleTrigger.tsx           # Smart contract oracle
│   │   └── Marketplace.tsx              # ZKP data marketplace
│   └── lib/
│       └── wagmi.ts                     # Web3 configuration
├── .env.local
└── package.json
```

## 🔑 API Keys

The following API keys are pre-configured (for demo purposes):

- **GenBank API**: `632c8aedfbf2d17fef87732e99e74e30c209`
- **OpenFDA API**: `T9aazFQrce5ACd2DfcN5TiSNSXBq5verWDImDXAv`

For production, get your own API keys:
- GenBank: https://www.ncbi.nlm.nih.gov/account/
- OpenFDA: https://open.fda.gov/apis/authentication/

## 🌐 Supported Networks

- **BNB Smart Chain (BSC)** - Mainnet
- **BSC Testnet** - For development

## 🎨 Design

Inspired by modern surfing templates with:
- Dark ocean theme (deep blue, teal, purple)
- Wave animations
- Glassmorphism cards
- Neon glow effects
- Smooth transitions

## 📝 How It Works

### 1. AI Matcher (Tinder for Science)
- Investors search for research topics
- AI queries PubMed/GenBank for relevant papers
- System extracts researcher information
- Displays top matches with funding options

### 2. Smart Contract Oracle
- Funds locked in BNB Chain smart contract
- Oracle monitors ClinicalTrials.gov for study status
- When status = "COMPLETED", oracle triggers fund release
- Researcher receives payment in 3 seconds

### 3. ZKP Marketplace
- Researchers list genomic/medical data
- Data encrypted with Zero-Knowledge Proof
- Buyers verify data validity without seeing contents
- After payment, buyer gets access to actual data

## 🚀 Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

Make sure to set `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` in your deployment environment variables.

## 🔗 Links

- [BNB Chain](https://www.bnbchain.org/)
- [WalletConnect](https://walletconnect.com/)
- [RainbowKit](https://www.rainbowkit.com/)
- [PubMed API](https://www.ncbi.nlm.nih.gov/home/develop/api/)
- [ClinicalTrials.gov API](https://clinicaltrials.gov/data-api/about-api)

---

Built with ❤️ for the DeSci community
