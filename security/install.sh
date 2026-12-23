#!/bin/sh
# Run only from the reviewed repository root. Replacing the trusted copy is never automatic.
set -eu
umask 077
test -d .git
test -z "$(git config --get core.hooksPath || true)" || { echo "Review existing hooks first"; exit 1; }
for hook in pre-commit pre-push; do
  if test -e ".git/hooks/$hook" && ! cmp -s ".git/hooks/$hook" security/scan; then
    echo "Review existing $hook before installation"; exit 1
  fi
done
mkdir -p .git/btnn/tools .git/hooks
cp scripts/release.mjs security/assets.txt security/gitleaks.toml wrangler.toml wrangler.www.toml .git/btnn/
cp security/gitleaks.toml .git/hooks/
for hook in pre-commit pre-push; do
  install -m 700 security/scan ".git/hooks/$hook"
done
cp package-lock.json package.json .git/btnn/tools/
(cd .git/btnn/tools && npm ci --ignore-scripts --no-audit --no-fund)
docker pull node@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f
