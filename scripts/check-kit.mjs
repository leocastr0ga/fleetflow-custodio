#!/usr/bin/env node
// Kit guard: fails (exit 1, file:line per finding) when UI drift returns.
// Scope: src/**/*.{ts,tsx}. Exempt: src/components/ui (the kit) and src/components/shell (app chrome).
// Rules:
//   raw-element   <button <table <input <select <textarea outside the kit -> use the kit component
//   radix-import  any @radix-ui import outside the kit -> use ui/Modal, ui/Tabs, ...
//   arbitrary-px  [13px]-style class outside the kit -> use a theme token or the Tailwind scale
//   drift-name    exported component named *Header|*Dialog|*Modal|*Chip|*Pill|*Panel|*Card in an area
//                 (operations, network, intelligence, system, auth) -> use the kit equivalent
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = join(ROOT, 'src')
const EXEMPT = [join('src', 'components', 'ui') + sep, join('src', 'components', 'shell') + sep]
const AREAS = ['operations', 'network', 'intelligence', 'system', 'auth'].map((a) => join('src', 'components', a) + sep)

// Allowlist for drift-name. Max 5 entries, each with a reason. Keep empty unless a name is genuinely not UI drift.
const ALLOWLIST = [
  // { file: 'src/components/x/Y.tsx', name: 'SomeCard', reason: '...' },
]
if (ALLOWLIST.length > 5) {
  console.error('check-kit: allowlist exceeds 5 entries')
  process.exit(1)
}

const RAW = /<(button|table|input|select|textarea)(?=[\s>/])/
const RADIX = /from\s+['"]@radix-ui\//
const ARBITRARY_PX = /\[\d+(\.\d+)?px\]/
const EXPORT_NAME = /export\s+(?:function|const|class)\s+([A-Za-z0-9_]+)/
const DRIFT_SUFFIX = /(Header|Dialog|Modal|Chip|Pill|Panel|Card)$/

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(ts|tsx)$/.test(name)) out.push(p)
  }
  return out
}

const findings = []
for (const abs of walk(SRC)) {
  const rel = relative(ROOT, abs)
  if (EXEMPT.some((e) => rel.startsWith(e))) continue
  const inArea = AREAS.some((a) => rel.startsWith(a))
  const lines = readFileSync(abs, 'utf8').split('\n')
  lines.forEach((line, i) => {
    const code = line.trim()
    if (code.startsWith('//') || code.startsWith('*') || code.startsWith('/*')) return
    const where = `${rel}:${i + 1}`
    const m = RAW.exec(line)
    if (m) findings.push(`${where}: raw-element <${m[1]} -> use the kit component (Button, IconButton, DataTable, Field/TextField, Select, Textarea, Toggle, SegmentedControl, PressableRow)`)
    if (RADIX.test(line)) findings.push(`${where}: radix-import -> use the kit (ui/Modal, ui/Tabs, ui/Tooltip, ui/Toast)`)
    if (ARBITRARY_PX.test(line)) findings.push(`${where}: arbitrary-px ${line.match(ARBITRARY_PX)[0]} -> use a theme token or the Tailwind scale`)
    if (inArea) {
      const e = EXPORT_NAME.exec(line)
      if (e && DRIFT_SUFFIX.test(e[1]) && !ALLOWLIST.some((a) => a.file === rel && a.name === e[1])) {
        findings.push(`${where}: drift-name ${e[1]} -> use the kit component (PageHeader, Modal, Badge, Card, AgentCard, SearchField, MonitoringPill)`)
      }
    }
  })
}

if (findings.length) {
  console.error(`check-kit: ${findings.length} finding(s)`)
  for (const f of findings) console.error(`  ${f}`)
  process.exit(1)
}
console.log('check-kit: ok (no kit drift)')
