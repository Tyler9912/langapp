#!/bin/bash
# Deploy LinguaRep to production and update all domain aliases.
# Usage: bash deploy.sh

set -e

echo "Building and deploying..."
DEPLOY_URL=$(npx vercel --prod --yes 2>&1 | grep "Production:" | tail -1 | awk '{print $2}')
# Strip the unique deployment URL from the output
DEPLOY_HOST=$(echo "$DEPLOY_URL" | sed 's|https://||')

echo "Deployed to: $DEPLOY_HOST"
echo "Aliasing domains..."

npx vercel alias "$DEPLOY_HOST" langapp-rho.vercel.app
npx vercel alias "$DEPLOY_HOST" bisfoodservice.vercel.app

echo "Done! Both domains are live:"
echo "  https://langapp-rho.vercel.app"
echo "  https://bisfoodservice.vercel.app"
