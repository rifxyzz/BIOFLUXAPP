# BioFlux Setup Guide

## Quick Start

1. **Get WalletConnect Project ID**
   - Go to https://cloud.walletconnect.com
   - Create a free account
   - Create a new project
   - Copy your Project ID

2. **Configure Environment**
   ```bash
   cd /Users/whitebirdxbt/bioflux-app
   ```
   
   Edit `.env.local` and replace `your_project_id_here` with your actual WalletConnect Project ID

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   Open http://localhost:3000

## Features Overview

### 🤖 AI Matcher
- Search for research topics (Cancer, Genomics, CRISPR, etc.)
- AI queries PubMed database with 36M+ papers
- Displays matching researchers with institutions
- Click "Connect & Fund" to initiate funding

### ⚡ Smart Contract Oracle
- Enter a clinical trial or drug name
- System checks ClinicalTrials.gov API
- If status = "COMPLETED", triggers fund release
- Displays JSON oracle signal for blockchain

### 🔒 ZKP Marketplace
- Browse genomic datasets
- All data protected with Zero-Knowledge Proof
- Verify data validity before purchase
- Buy with BNB cryptocurrency

## Web3 Wallet Connection

1. Click "Connect Wallet" in top-right
2. Choose your wallet (MetaMask, WalletConnect, etc.)
3. Switch to BNB Chain network
4. Approve connection

## API Endpoints

### `/api/search?q=keyword`
Searches PubMed/Europe PMC for researchers

### `/api/clinical-trials?q=study`
Checks ClinicalTrials.gov for study status

## Troubleshooting

**Wallet won't connect?**
- Make sure you have a valid WalletConnect Project ID in `.env.local`
- Try refreshing the page
- Check browser console for errors

**API not returning results?**
- APIs are rate-limited, try again in a few seconds
- Check your internet connection
- Fallback mock data will be shown if APIs fail

**Build errors?**
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Make sure you're using Node.js 18+

## Next Steps

1. **Deploy to Production**
   - Push to GitHub
   - Connect to Vercel
   - Add environment variables
   - Deploy

2. **Customize**
   - Edit colors in `src/app/globals.css`
   - Modify components in `src/components/`
   - Add more API integrations

3. **Add Smart Contracts**
   - Write Solidity contracts for fund escrow
   - Deploy to BSC Testnet
   - Integrate with frontend using wagmi

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [RainbowKit Docs](https://www.rainbowkit.com/docs/introduction)
- [wagmi Docs](https://wagmi.sh)
- [BNB Chain Docs](https://docs.bnbchain.org)
