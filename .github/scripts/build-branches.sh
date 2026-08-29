#!/usr/bin/env bash
# Builds every branch on origin into one static site:
#   /            branch index
#   /b/<branch>/ that branch's static export
#
# Branches are built from throwaway worktrees, so nothing here edits a branch.
set -euo pipefail

repo_root="$(git rev-parse --show-toplevel)"
site="$repo_root/site"
work="$(mktemp -d)"

owner="${GITHUB_REPOSITORY%%/*}"
name="${GITHUB_REPOSITORY#*/}"
if [ "$name" = "$owner.github.io" ]; then prefix=""; else prefix="/$name"; fi

rm -rf "$site"
mkdir -p "$site/b"

mapfile -t branches < <(
  git for-each-ref --format='%(refname:short)' refs/remotes/origin |
    sed 's|^origin/||' | grep -vx 'HEAD' | sort
)
echo "Branches: ${branches[*]}"

built=()
failed=()
shared_modules=""
shared_lock=""

for branch in "${branches[@]}"; do
  slug="$(printf '%s' "$branch" | tr '/' '-')"
  tree="$work/$slug"
  echo "::group::$branch"
  git worktree add --detach --quiet "$tree" "origin/$branch"

  app="$tree/femmeflats"
  if [ ! -f "$app/package.json" ]; then
    echo "::warning::$branch has no femmeflats/package.json — skipping"
    failed+=("$branch")
    echo "::endgroup::"
    continue
  fi

  # Wrap the branch's own next.config so CI can inject basePath without editing the branch.
  if [ -f "$app/next.config.ts" ]; then
    mv "$app/next.config.ts" "$app/next.config.base.ts"
    cat > "$app/next.config.ts" <<'CONFIG'
import base from "./next.config.base";

// Written by CI. Each branch is served from its own subpath on GitHub Pages, and
// trailing slashes keep every route resolvable as <route>/index.html on a plain
// static host.
export default {
  ...base,
  basePath: process.env.BASE_PATH || "",
  trailingSlash: true,
};
CONFIG
  fi

  # Reuse one install across branches whose lockfile is identical; hardlinks make
  # the copy nearly free.
  lock="$(sha256sum "$app/package-lock.json" | cut -d' ' -f1)"
  if [ -n "$shared_modules" ] && [ "$lock" = "$shared_lock" ]; then
    cp -al "$shared_modules" "$app/node_modules" 2>/dev/null ||
      cp -R "$shared_modules" "$app/node_modules"
  else
    ( cd "$app" && npm ci --no-audit --no-fund ) || {
      echo "::warning::$branch failed to install"
      failed+=("$branch")
      echo "::endgroup::"
      continue
    }
    shared_modules="$app/node_modules"
    shared_lock="$lock"
  fi

  if ( cd "$app" && BASE_PATH="$prefix/b/$slug" npm run build ); then
    cp -R "$app/out" "$site/b/$slug"
    built+=("$branch")
  else
    echo "::warning::$branch failed to build"
    failed+=("$branch")
  fi
  echo "::endgroup::"
done

if [ ${#built[@]} -eq 0 ]; then
  echo "::error::no branch built"
  exit 1
fi

# ---- branch index -----------------------------------------------------------

esc() { python3 -c 'import html,sys; print(html.escape(sys.argv[1]))' "$1"; }

cards=""
for branch in "${built[@]}"; do
  slug="$(printf '%s' "$branch" | tr '/' '-')"
  subject="$(esc "$(git log -1 --format=%s "origin/$branch")")"
  when="$(git log -1 --date=format:'%d %b %Y' --format=%ad "origin/$branch")"
  sha="$(git rev-parse --short "origin/$branch")"
  cards+="$(cat <<CARD
      <a class="card" href="b/$slug/">
        <span class="branch">$(esc "$branch")</span>
        <span class="subject">$subject</span>
        <span class="meta">$sha &middot; $when</span>
      </a>
CARD
)"
done

notes=""
if [ ${#failed[@]} -gt 0 ]; then
  notes="<p class=\"failed\">Did not build: $(esc "${failed[*]}")</p>"
fi

cat > "$site/index.html" <<INDEX
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FemmeFlats &middot; branches</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@600&display=swap" rel="stylesheet">
<style>
  :root {
    --sage: #E8EDE6;
    --sage-mid: #A8B8A8;
    --sage-dark: #2D3A2D;
    --sage-muted: #5C6D5C;
    --ivory: #F8F6F0;
    --sand: #C4A882;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: var(--sage);
    color: var(--sage-dark);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    padding: 12vh 24px 10vh;
  }
  main { width: 100%; max-width: 620px; }
  h1 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(2rem, 6vw, 2.75rem);
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .lede { color: var(--sage-muted); margin-top: 10px; font-size: 0.95rem; }
  .rule { height: 1px; background: var(--sage-mid); opacity: 0.6; margin: 32px 0 20px; }
  .card {
    display: block;
    background: var(--ivory);
    border: 1px solid transparent;
    border-radius: 14px;
    padding: 18px 20px;
    margin-bottom: 12px;
    text-decoration: none;
    color: inherit;
    transition: border-color 0.18s, transform 0.18s;
  }
  .card:hover { border-color: var(--sand); transform: translateY(-2px); }
  .branch { display: block; font-weight: 600; font-size: 1.02rem; }
  .subject { display: block; color: var(--sage-muted); font-size: 0.9rem; margin-top: 4px; }
  .meta {
    display: block;
    color: var(--sage-mid);
    font-size: 0.78rem;
    margin-top: 8px;
    font-variant-numeric: tabular-nums;
  }
  .failed { color: var(--sage-muted); font-size: 0.85rem; margin-top: 20px; }
  footer { color: var(--sage-mid); font-size: 0.78rem; margin-top: 28px; }
  footer a { color: inherit; }
</style>
</head>
<body>
  <main>
    <h1>FemmeFlats</h1>
    <p class="lede">Every branch, built and live. Pick one.</p>
    <div class="rule"></div>
$cards
    $notes
    <footer>Rebuilt on every push &middot; <a href="https://github.com/$GITHUB_REPOSITORY">$GITHUB_REPOSITORY</a></footer>
  </main>
</body>
</html>
INDEX

cp "$site/index.html" "$site/404.html"

git worktree prune
echo "Built: ${built[*]}"
