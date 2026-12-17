#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
test -f src/main.tsx && test -f src/portfolioRefinement.css || {
  echo "Run this script from the extracted portfolio project root." >&2
  exit 1
}
python3 - <<'PY'
from pathlib import Path
p = Path('src/main.tsx')
s = p.read_text()
line = 'import "./portfolioRefinement.css";'
if line in s:
    print("Portfolio refinement is already enabled.")
else:
    import re
    m = re.search(r'^import\s+["\']\./styles\.css["\'];?\s*$', s, flags=re.M)
    if not m:
        raise SystemExit("Could not find the existing stylesheet import. No source changes made.")
    s = s[:m.end()] + '\n' + line + '\n' + s[m.end():]
    p.write_text(s)
    print("Portfolio refinement enabled. Existing case study files unchanged.")
PY
