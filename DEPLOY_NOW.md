# 🚀 Deploy to Vercel - Step by Step

## ✅ Pre-Deployment Checklist
- [x] Security check passed
- [x] .env file is ignored
- [x] All changes committed
- [x] GitHub repository ready

## 📤 Step 1: Push to GitHub

```bash
git push origin main
```

## 🌐 Step 2: Deploy on Vercel

### Option A: Via Vercel Dashboard (Easiest)

1. **Go to Vercel:**
   - Visit: https://vercel.com
   - Click "Sign Up" or "Log In"
   - **Sign in with GitHub** (recommended)

2. **Import Your Project:**
   - Click "Add New..." → "Project"
   - Find your repository: `SarthakT7/roomflow-ai-design`
   - Click "Import"

3. **Configure Project:**
   - **Framework Preset:** Vite (should auto-detect)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `dist` (auto-detected)
   - **Install Command:** `npm install` (auto-detected)

4. **Add Environment Variables:**
   Click "Environment Variables" and add these:
   
   **Variable 1:**
   - Name: `VITE_SUPABASE_URL`
   - Value: `https://dpfyopmahqxngkqcvepk.supabase.co`
   - Environments: ☑ Production ☑ Preview ☑ Development
   
   **Variable 2:**
   - Name: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwZnlvcG1haHF4bmdrcWN2ZXBrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczODYwMTksImV4cCI6MjA4Mjk2MjAxOX0.nlnFRXpiVdHCOzEZ3lFi5vBKElLYJXDECw8bTMJwXB0`
   - Environments: ☑ Production ☑ Preview ☑ Development

5. **Deploy:**
   - Click "Deploy" button
   - Wait 2-3 minutes for build
   - Your site will be live! 🎉

6. **Get Your Live URL:**
   - After deployment, Vercel will show your live URL
   - Example: `https://roomflow-ai-design.vercel.app`
   - You can also set a custom domain later

---

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI (if not installed)
npm install -g vercel

# Or use npx (no installation)
npx vercel

# Follow the prompts:
# - Login to Vercel
# - Link to your project
# - Add environment variables when prompted
# - Deploy!

# For production deployment:
npx vercel --prod
```

---

## ✅ Post-Deployment

After deployment:

1. **Test Your Live Site:**
   - Visit the URL Vercel provides
   - Test authentication
   - Test image upload
   - Verify everything works

2. **Check Build Logs:**
   - If something fails, check the build logs in Vercel dashboard
   - Look for any error messages

3. **Update Environment Variables (if needed):**
   - Go to Project Settings → Environment Variables
   - Add/update as needed
   - Redeploy after changes

---

## 🔄 Continuous Deployment

Vercel automatically deploys when you:
- Push to `main` branch → Production deployment
- Push to other branches → Preview deployment
- Create a Pull Request → Preview deployment

No manual deployment needed! 🎉

---

## 🐛 Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version (Vercel auto-detects)

### Environment Variables Not Working
- Ensure variables start with `VITE_` prefix
- Redeploy after adding new variables
- Check variable names are exact (case-sensitive)

### 404 Errors on Routes
- Verify `vercel.json` has the rewrite rule (already configured ✅)
- Check React Router is set up correctly

---

## 📝 Important Notes

1. **Edge Function Secrets:** 
   - `REPLICATE_API_TOKEN` and `SERVICE_ROLE_KEY` are set in **Supabase Dashboard**
   - NOT in Vercel environment variables
   - Go to: Supabase → Settings → Edge Functions → Secrets

2. **Custom Domain:**
   - After deployment, you can add a custom domain
   - Go to Project Settings → Domains

3. **Analytics:**
   - Vercel provides analytics in the dashboard
   - Check your project dashboard for insights

---

**Ready to deploy! Follow the steps above. 🚀**

