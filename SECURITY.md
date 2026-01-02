# Security Checklist for GitHub Deployment

## ✅ Pre-Deployment Security Checks

Before pushing to GitHub, ensure:

### 1. Environment Variables
- [x] `.env` file is in `.gitignore` (✓ Verified)
- [x] `.env.example` exists with placeholder values (✓ Created)
- [x] No actual API keys in `.env.example`
- [x] All secrets use environment variables, not hardcoded values

### 2. API Keys & Secrets
- [x] No Supabase keys in code
- [x] No Replicate API tokens in code
- [x] No Razorpay keys in code
- [x] No service role keys in code

### 3. Files to Exclude
- [x] `.env` files (ignored)
- [x] `node_modules/` (ignored)
- [x] `dist/` build files (ignored)
- [x] Supabase temp files (ignored)

### 4. Edge Function Secrets
**IMPORTANT:** Edge Function secrets are stored in Supabase Dashboard, NOT in `.env`:
- `REPLICATE_API_TOKEN` - Set in Supabase Dashboard → Settings → Edge Functions → Secrets
- `SERVICE_ROLE_KEY` - Set in Supabase Dashboard → Settings → Edge Functions → Secrets

## 🔒 What's Safe to Commit

✅ Safe to commit:
- `.env.example` (with placeholders)
- Source code
- Configuration files (without secrets)
- `setup-supabase.sql` (no secrets, just SQL)
- `README.md`
- `package.json`

❌ NEVER commit:
- `.env` file
- Any file with actual API keys
- Service role keys
- Access tokens

## 🚀 Deployment Steps

1. **Verify .env is ignored:**
   ```bash
   git status
   # Should NOT show .env
   ```

2. **Check for any tracked secrets:**
   ```bash
   git ls-files | grep -E "\.env$"
   # Should return nothing
   ```

3. **Review changes before committing:**
   ```bash
   git diff
   # Review all changes, ensure no secrets
   ```

4. **Commit and push:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

## 📝 For Contributors

When cloning this repository:
1. Copy `.env.example` to `.env`
2. Fill in your own API keys (never commit `.env`)
3. Set Edge Function secrets in Supabase Dashboard

## ⚠️ If You Accidentally Committed Secrets

If you accidentally committed secrets:
1. **IMMEDIATELY** rotate/regenerate all exposed keys
2. Remove from git history:
   ```bash
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch .env" \
     --prune-empty --tag-name-filter cat -- --all
   ```
3. Force push (⚠️ warn collaborators first)
4. Update all exposed keys in Supabase/Replicate/etc.

## 🔐 Current Security Status

- ✅ `.env` is properly ignored
- ✅ No hardcoded API keys in source code
- ✅ All secrets use environment variables
- ✅ Edge Function secrets stored in Supabase Dashboard

