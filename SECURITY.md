# 🔒 Security Best Practices

## ✅ Sudah Diamankan

### 1. API Keys Protection
- ✅ Semua API keys dipindahkan ke `.env.local`
- ✅ `.env.local` sudah ada di `.gitignore` (tidak akan ter-commit)
- ✅ File `.env.example` dibuat sebagai template (tanpa keys asli)
- ✅ API keys hanya digunakan di server-side (API routes)

### 2. Environment Variables
```bash
# File yang AMAN untuk di-commit:
.env.example          ✅ Template tanpa keys asli

# File yang TIDAK BOLEH di-commit:
.env.local            ❌ Berisi keys asli (sudah di .gitignore)
```

### 3. Git Protection
`.gitignore` sudah mengamankan:
- `.env*` - Semua file environment
- `node_modules/` - Dependencies
- `.next/` - Build files

## 📋 Checklist Sebelum Push ke GitHub

```bash
# 1. Pastikan .env.local tidak ter-track
git status

# Jika .env.local muncul, tambahkan ke .gitignore:
echo ".env.local" >> .gitignore

# 2. Cek file yang akan di-commit
git add .
git status

# 3. Pastikan TIDAK ADA file ini:
# ❌ .env.local
# ❌ .env
# ❌ API keys di kode

# 4. Aman untuk commit
git commit -m "Initial commit"
git push
```

## 🔑 API Keys yang Digunakan

### PubMed/Europe PMC
- **Status**: Tidak perlu API key untuk basic search
- **Rate Limit**: 3 requests/second
- **Dokumentasi**: https://europepmc.org/RestfulWebService

### ClinicalTrials.gov
- **Status**: Public API, tidak perlu key
- **Rate Limit**: Tidak ada limit resmi
- **Dokumentasi**: https://clinicaltrials.gov/data-api/about-api

### GenBank (Optional)
- **Status**: Opsional, ada fallback
- **Get Key**: https://www.ncbi.nlm.nih.gov/account/
- **Lokasi**: `GENBANK_API_KEY` di `.env.local`

### OpenFDA (Optional)
- **Status**: Opsional, ada fallback
- **Get Key**: https://open.fda.gov/apis/authentication/
- **Lokasi**: `OPENFDA_API_KEY` di `.env.local`

## 🚀 Deploy ke Production

### Vercel
1. Push code ke GitHub (tanpa .env.local)
2. Import project di Vercel
3. Tambahkan Environment Variables di Vercel dashboard:
   ```
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=xxx
   GENBANK_API_KEY=xxx (optional)
   OPENFDA_API_KEY=xxx (optional)
   ```

### Netlify / Railway / Render
Same process - tambahkan env vars di dashboard mereka.

## ⚠️ JANGAN PERNAH

❌ Commit file `.env.local` ke Git
❌ Hardcode API keys di kode
❌ Share API keys di chat/email
❌ Upload `.env.local` ke GitHub Issues
❌ Screenshot `.env.local` dan share

## ✅ SELALU

✅ Gunakan `.env.local` untuk development
✅ Gunakan `.env.example` sebagai template
✅ Tambahkan env vars di platform deployment
✅ Rotate keys jika ter-leak
✅ Gunakan different keys untuk dev/prod

## 🔄 Jika API Key Ter-Leak

1. **Segera revoke key** di dashboard provider
2. Generate key baru
3. Update `.env.local` dengan key baru
4. Update env vars di Vercel/deployment platform
5. Restart deployment

## 📚 Resources

- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)
- [Vercel Environment Variables](https://vercel.com/docs/projects/environment-variables)
- [Git Security Best Practices](https://docs.github.com/en/code-security/getting-started/best-practices-for-preventing-data-leaks-in-your-organization)
