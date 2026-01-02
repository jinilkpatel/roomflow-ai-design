#!/bin/bash
# Script to update the deployment link in README.md after Vercel deployment

if [ -z "$1" ]; then
    echo "Usage: ./update-deployment-link.sh https://your-app.vercel.app"
    echo ""
    echo "Example:"
    echo "  ./update-deployment-link.sh https://roomflow-ai-design.vercel.app"
    exit 1
fi

DEPLOYMENT_URL="$1"

# Update README.md
sed -i '' "s|https://your-app-name.vercel.app|${DEPLOYMENT_URL}|g" README.md

echo "✅ Updated deployment link in README.md to: ${DEPLOYMENT_URL}"
echo ""
echo "Next steps:"
echo "  1. Review the changes: git diff README.md"
echo "  2. Commit: git add README.md && git commit -m 'Update deployment link'"
echo "  3. Push: git push origin main"

