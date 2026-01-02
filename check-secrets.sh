#!/bin/bash
# Pre-commit security check script
# Run this before committing to ensure no secrets are exposed

echo "🔒 Checking for exposed secrets..."

# Check if .env is tracked
if git ls-files | grep -q "\.env$"; then
    echo "❌ ERROR: .env file is tracked in git!"
    echo "   Remove it: git rm --cached .env"
    exit 1
fi

# Check for common secret patterns in tracked files
echo "Checking for hardcoded secrets..."
SECRETS_FOUND=0

# Check for JWT tokens (eyJ...)
if git diff --cached | grep -q "eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*"; then
    echo "❌ WARNING: Possible JWT token found in staged changes"
    SECRETS_FOUND=1
fi

# Check for Replicate tokens (r8_...)
if git diff --cached | grep -q "r8_[A-Za-z0-9_-]*"; then
    echo "❌ WARNING: Possible Replicate API token found in staged changes"
    SECRETS_FOUND=1
fi

# Check for Supabase service role keys
if git diff --cached | grep -qi "service_role.*eyJ"; then
    echo "❌ WARNING: Possible service role key found in staged changes"
    SECRETS_FOUND=1
fi

if [ $SECRETS_FOUND -eq 0 ]; then
    echo "✅ No obvious secrets found in staged changes"
    echo "✅ .env file is properly ignored"
    echo ""
    echo "Safe to commit!"
    exit 0
else
    echo ""
    echo "⚠️  Please review your changes before committing!"
    exit 1
fi

