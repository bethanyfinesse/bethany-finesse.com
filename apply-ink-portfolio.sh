#!/bin/bash
set -euo pipefail
if [[ ! -f package.json || ! -f src/main.tsx || ! -f src/router.tsx ]]; then
  echo "Run this from the root of your bethanyfinesse.com Vite project (not the Doable app)." >&2
  exit 1
fi
python3 - <<'PY'
from pathlib import Path
p=Path('src/main.tsx')
s=p.read_text()
marker='import { PortfolioHome } from "./pages/portfolio-ink/PortfolioHome";'
if marker in s:
 print('Portfolio homepage already wired up.')
else:
 lines=s.splitlines(keepends=True)
 hits=[i for i,l in enumerate(lines) if 'const p = path.replace(' in l]
 if len(hits)!=1:
  raise SystemExit("Could not identify the existing homepage route; no route files were modified. Send src/main.tsx for an adjusted patch.")
 backup=p.with_name('main.tsx.pre-ink-backup')
 if not backup.exists(): backup.write_text(s)
 lines.insert(hits[0]+1,'  if (p === "/") return <PortfolioHome />;\n')
 p.write_text(marker+'\n'+''.join(lines))
 print('Homepage route updated. Case-study routes unchanged. Original main.tsx backed up.')
PY
echo "Done. Run npm run dev to review and npm run build before deployment."
