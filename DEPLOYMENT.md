# Deployment Guide

This document provides instructions for deploying your Stellar Payment Hub to various platforms.

## Prerequisites

- A built version of the application (`bun run build`)
- Git repository with your code pushed to GitHub

## Option 1: Vercel (Recommended)

Vercel is the easiest and fastest way to deploy this application.

### Steps:

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Stellar White Belt submission"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Visit Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Build Settings**
   - Framework Preset: Vite
   - Build Command: `bun run build`
   - Output Directory: `dist`
   - Install Command: `bun install`

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at `your-project.vercel.app`

## Option 2: Netlify

### Steps:

1. **Build the project locally**
   ```bash
   bun run build
   ```

2. **Visit Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Your site is live!

**Or use CLI:**
```bash
bun add -g netlify-cli
netlify deploy --prod --dir=dist
```

## Option 3: GitHub Pages

### Steps:

1. **Install gh-pages**
   ```bash
   bun add -d gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   {
     "scripts": {
       "deploy": "bun run build && gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   Add base path:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   })
   ```

4. **Deploy**
   ```bash
   bun run deploy
   ```

## Option 4: Fleek (Web3 Hosting)

Perfect for Web3 projects!

### Steps:

1. **Visit Fleek**
   - Go to [fleek.co](https://fleek.co)
   - Connect your GitHub account

2. **Configure**
   - Framework: Vite
   - Build Command: `bun run build`
   - Publish Directory: `dist`

3. **Deploy**
   - Push to your repository
   - Fleek will auto-deploy
   - Get IPFS and traditional URLs

## Environment Variables

This application doesn't require environment variables as it runs on Stellar testnet by default.

If you want to switch to mainnet in the future, you would need to update:
- `src/utils/stellar.ts` - Change the server URL and network

## Post-Deployment Checklist

- [ ] Verify wallet connection works
- [ ] Test balance fetching
- [ ] Test sending a transaction
- [ ] Check transaction history loads
- [ ] Test on mobile devices
- [ ] Verify all links work (Stellar Expert, Freighter, etc.)
- [ ] Take screenshots for README
- [ ] Update README with live demo URL

## Troubleshooting

### Build Fails

- Make sure you're using the correct Node/Bun version
- Clear cache: `rm -rf node_modules && bun install`
- Try building locally first: `bun run build`

### Wallet Connection Issues

- Ensure the deployment uses HTTPS
- Check browser console for errors
- Verify Freighter wallet is installed and on testnet

### Transaction Failures

- Check if the account is funded
- Verify you're on Stellar testnet
- Check Horizon API status

## Support

If you encounter issues:
1. Check the [Stellar Documentation](https://developers.stellar.org/)
2. Visit [Stellar Stack Exchange](https://stellar.stackexchange.com/)
3. Join the [Stellar Discord](https://discord.gg/stellar)

---

**Remember:** Always test thoroughly on testnet before considering mainnet deployment!
