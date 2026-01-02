# Vercel Deployment Guide

## 🚀 Quick Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended for Beginners)

1. **Push to GitHub first:**
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Go to Vercel:**
   - Visit https://vercel.com
   - Sign up/Login with GitHub

3. **Import Project:**
   - Click "Add New Project"
   - Select your GitHub repository
   - Click "Import"

4. **Configure Project:**
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `dist` (auto-detected)
   - **Install Command:** `npm install`

5. **Add Environment Variables:**
   Click "Environment Variables" and add:
   - `VITE_SUPABASE_URL` = `https://dpfyopmahqxngkqcvepk.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwZnlvcG1haHF4bmdrcWN2ZXBrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczODYwMTksImV4cCI6MjA4Mjk2MjAxOX0.nlnFRXpiVdHCOzEZ3lFi5vBKElLYJXDECw8bTMJwXB0`

6. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live! 🎉

---

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI (optional - can use npx instead):**
   ```bash
   # Option A: Install globally (may need sudo)
   npm install -g vercel
   
   # Option B: Use npx (no installation needed)
   npx vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - When asked about environment variables, add them:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`

4. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

---

## ⚙️ Vercel Configuration

Your `vercel.json` is already configured for React Router:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This ensures all routes work correctly with React Router.

---

## 🔐 Environment Variables in Vercel

### Required Variables:
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anon key

### Where to Set:
1. **Via Dashboard:**
   - Project Settings → Environment Variables
   - Add each variable for Production, Preview, and Development

2. **Via CLI:**
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   ```

### ⚠️ Important Notes:
- Edge Function secrets (`REPLICATE_API_TOKEN`, `SERVICE_ROLE_KEY`) are set in **Supabase Dashboard**, NOT in Vercel
- Only frontend environment variables go in Vercel
- Variables starting with `VITE_` are exposed to the browser (safe for anon keys)

---

## 📝 Post-Deployment Checklist

After deployment:

- [ ] Test the live URL
- [ ] Verify authentication works
- [ ] Test image upload
- [ ] Check Edge Functions are working
- [ ] Verify environment variables are set correctly
- [ ] Test on mobile devices

---

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to:
- `main` branch → Production
- Other branches → Preview deployments

No manual deployment needed after initial setup!

---

## 🐛 Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure `package.json` has correct build script
- Verify all dependencies are in `package.json`

### Environment Variables Not Working
- Ensure variables start with `VITE_` for Vite projects
- Redeploy after adding new variables
- Check variable names match exactly (case-sensitive)

### Routing Issues
- Verify `vercel.json` has the rewrite rule
- Check React Router is configured correctly

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite on Vercel](https://vercel.com/guides/deploying-vite)
- [Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

---

**Your project is ready for Vercel! 🚀**

