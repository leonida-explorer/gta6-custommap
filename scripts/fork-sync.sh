#!/usr/bin/env bash
# fork: merges upstream (fbritoferreira/gta6) into this fork and pushes. Files the fork deleted on
# purpose stay deleted; any other conflict stops the run so nothing broken is published.
set -euo pipefail

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git remote add upstream https://github.com/fbritoferreira/gta6.git 2>/dev/null || true
git fetch --no-tags upstream main

if git merge-base --is-ancestor upstream/main HEAD; then
  echo "Already up to date with upstream."
  exit 0
fi

DELETED=(.github/workflows/pages.yml .github/workflows/tiles.yml .github/workflows/cla.yml public/ga.js)

if ! git merge --no-edit upstream/main; then
  for f in "${DELETED[@]}"; do
    git rm -q --ignore-unmatch -- "$f" 2>/dev/null || true
  done
  if git diff --name-only --diff-filter=U | grep -q .; then
    echo "::error::Upstream changes conflict with the fork's own changes in:"
    git diff --name-only --diff-filter=U
    exit 1
  fi
  git commit --no-edit
fi

# A clean merge can still bring back a deleted file that upstream added again.
for f in "${DELETED[@]}"; do
  if [ -e "$f" ]; then git rm -q -- "$f"; fi
done
git diff --cached --quiet || git commit -m "fork: keep upstream-only files removed"

git push origin HEAD:main
