#!/bin/sh
# Docker build helper: installs Font Awesome Pro into /fa-src when FONTAWESOME_NPM_AUTH_TOKEN is set and valid,
# otherwise Font Awesome Free. Kept as a script so the token never appears in the Dockerfile's RUN text (build logs).
set -e
mkdir -p /fa-src && cd /fa-src && npm init -y >/dev/null
PKG=""
if [ -n "$FONTAWESOME_NPM_AUTH_TOKEN" ]; then
  printf '@fortawesome:registry=https://npm.fontawesome.com/\n//npm.fontawesome.com/:_authToken=%s\n' "$FONTAWESOME_NPM_AUTH_TOKEN" > .npmrc
  if npm install --no-audit --no-fund @fortawesome/fontawesome-pro >/dev/null 2>&1; then PKG=fontawesome-pro; else echo "Font Awesome Pro install failed (token rejected?), using Free"; fi
  rm -f .npmrc
fi
if [ -z "$PKG" ]; then
  npm install --no-audit --no-fund @fortawesome/fontawesome-free >/dev/null
  PKG=fontawesome-free
fi
echo "$PKG" > /fa-src/PKG
echo "Font Awesome source: $PKG"
