#!/bin/bash
# Deploy to Cloudflare Pages, run on the Mac: ./deploy-frontend.sh
# Runs only on main with no uncommitted changes (regenerated preview images don't count).
# Always regenerates the preview images from the current content, builds dist/
# and uploads it. Needs local Chrome. The Cloudflare values come from .env (names in .env.example).

set -euo pipefail

cd "$(dirname "$0")"

branch="main"
current=$(git branch --show-current)
if [ "$current" != "$branch" ]; then
    echo "On branch \"$current\"; deploys run only from $branch"
    exit 1
fi
if [ -n "$(git status --porcelain -- . ':!images/og')" ]; then
    echo "Uncommitted changes; deploys run only from a clean $branch"
    exit 1
fi

# Node 22 from nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
if command -v nvm &> /dev/null; then
    nvm use 22 || nvm install 22
fi

if [ ! -f .env ]; then
    echo "Missing .env (copy .env.example and fill it in)"
    exit 1
fi
set -a
. ./.env
set +a

for name in CLOUDFLARE_API_TOKEN CLOUDFLARE_ACCOUNT_ID CLOUDFLARE_PAGES_PROJECT; do
    if [ -z "${!name:-}" ]; then
        echo "Missing $name in .env"
        exit 1
    fi
done

echo "Generating preview images..."
node scripts/og.mjs

echo "Building dist/..."
node scripts/build.mjs

# The first deploy creates the Pages project
if ! npx -y wrangler pages project list | grep -qw "$CLOUDFLARE_PAGES_PROJECT"; then
    echo "Creating Pages project $CLOUDFLARE_PAGES_PROJECT..."
    npx -y wrangler pages project create "$CLOUDFLARE_PAGES_PROJECT" --production-branch=main
fi

echo "Deploying to Cloudflare Pages..."
npx -y wrangler pages deploy dist --project-name="$CLOUDFLARE_PAGES_PROJECT" --branch=main
