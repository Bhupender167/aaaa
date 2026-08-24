# 🚀 Vercel Deployment Guide

## Prerequisites
- GitHub account with repository pushed
- Vercel account (https://vercel.com)
- TMDB API key
- Clerk publishable key

## Step 1: Prepare Environment Variables

Your `.env.example` file has been created with required variables:
```
VITE_TMDB_API_KEY=your_tmdb_api_key_here
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
```

**Never commit `.env` file** - it's now in `.gitignore`

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Select **Project Settings**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install` (default)

5. Go to **Environment Variables** and add:
   ```
   VITE_TMDB_API_KEY = your_actual_tmdb_api_key
   VITE_CLERK_PUBLISHABLE_KEY = your_actual_clerk_key
   ```

6. Click **Deploy** ✅

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables when prompted
# Then go to Dashboard → Project Settings → Environment Variables to add them

# Redeploy with environment variables
vercel --prod
```

## Step 3: Verify Deployment

After deployment:
1. Check Vercel dashboard for build status
2. Visit your deployed URL
3. Test:
   - ✅ Movies load
   - ✅ Search works
   - ✅ Authentication (Clerk) works
   - ✅ Trending section displays

## Step 4: Configure Custom Domain (Optional)

In Vercel Dashboard:
1. Go to **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions

## Troubleshooting

### Build Fails
- Check logs in Vercel dashboard
- Ensure `npm run build` works locally: `npm run build`
- Verify all dependencies in `package.json`

### Environment Variables Not Working
- Double-check variable names in Vercel match `.env.example`
- Redeploy after adding environment variables
- Ensure they start with `VITE_` for Vite to pick them up

### API Calls Fail
- Verify TMDB API key is correct and active
- Check Clerk configuration is deployed correctly
- Look at browser console for CORS issues

## Production Checklist

- ✅ `.env` file added to `.gitignore`
- ✅ `vercel.json` configured
- ✅ `package.json` scripts verified
- ✅ TypeScript build working locally
- ✅ All dependencies installed
- ✅ Environment variables set in Vercel
- ✅ Build command tested locally

## Redeploy on Changes

Vercel automatically deploys when you push to your main branch. To manually redeploy:

```bash
vercel --prod
```

---

**Good to go! 🎬**
