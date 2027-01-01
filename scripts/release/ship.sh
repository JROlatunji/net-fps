#!/bin/bash
# The committed branch goes to main, master and the live site, once it's been
# checked in a browser. Only when the Groom has said to publish.
#   scripts/release/ship.sh "what changed"      (DRY=1: build and check, publish nothing)
# Takes about 2 minutes. main and master must be behind this branch, not beside it.
set -e -o pipefail
R=$(git rev-parse --show-toplevel); U=https://jrolatunji.github.io/net-fps; W=$(mktemp -d)
export NODE_PATH=${NODE_PATH:-/opt/node22/lib/node_modules} # (Playwright)
cd "$R"; [ -n "$1" ] || { echo "say what changed"; exit 1; }
[ -n "$DRY" ] || [ -z "$(git status --porcelain)" ] || { echo "not committed"; exit 1; }
git fetch -q origin main master gh-pages
for b in main master; do git merge-base --is-ancestor origin/$b HEAD || { echo "$b has moved on: merge it first"; exit 1; }; done
node scripts/check-names.mjs || exit 1
npm run build >/dev/null 2>&1; V=$(cat dist/version.json)
git worktree add --detach "$W/pages" origin/gh-pages >/dev/null 2>&1
P=
done_() { [ -z "$P" ] || kill $P 2>/dev/null || true; cd "$R"; git worktree remove --force "$W/pages" 2>/dev/null || true; rm -rf "$W"; }
trap done_ EXIT
cd "$W/pages"
# (party/ and .nojekyll stay: they aren't in the build)
rm -rf audio css images index.html js models version.json; cp -r "$R/dist/." .; [ -d party ] && [ -f .nojekyll ]
python3 -m http.server 8131 >/dev/null 2>&1 & P=$!; sleep 1
O=$(timeout "${SMOKE_TIMEOUT:-100}" node "$R/scripts/release/smoke.cjs" http://127.0.0.1:8131/ </dev/null 2>&1) || true
echo "$O" | tail -4; echo "$O" | grep -q "^bad \[\]" || { echo "page errors: not published"; exit 1; }
[ -z "$DRY" ] || { echo "dry run: nothing published"; exit 0; }
# (main first, all or nothing: if another agent's got there since we looked, it's refused, and nothing of ours goes live without theirs)
cd "$R"; git push --atomic origin HEAD:$(git branch --show-current) HEAD:main HEAD:master 2>&1 | tail -3 || { echo "main has moved on: merge origin/main, test it again, and ship again. Nothing published"; exit 1; }
# (--allow-empty: the same game again, if GitHub lost the last one before it was live, as it did on Dec 30)
cd "$W/pages"; git add -A; git commit --allow-empty -qm "Deploy: $1"; git push origin HEAD:gh-pages 2>&1 | tail -1 || { echo "main is pushed, but NOT live: somebody else was publishing. Fetch, merge origin/main and ship again"; exit 1; }
for i in $(seq 30); do [ "$(curl -s "$U/version.json?$RANDOM")" = "$V" ] && break; sleep 4; done
echo "wanted $V, live $(curl -s "$U/version.json?$RANDOM")"
