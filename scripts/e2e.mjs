import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
const root = path.resolve(import.meta.dirname, '..')
const dsh = process.env.DSH_BIN || 'dsh'
const profile = 'e2e-academic'
const home = mkdtempSync(path.join(tmpdir(), 'dsh-academic-e2e-'))
const env = { ...process.env, DSH_HOME: home }
const run = args => {
  const r = spawnSync(dsh, args, { cwd: root, env, encoding: 'utf8', windowsHide: true })
  if (r.status !== 0) throw new Error(`dsh ${args.join(' ')} failed: ${(r.stderr || r.stdout || '').slice(0, 1000)}`)
  return r.stdout
}
try {
  const specs = [
    'dsh-research-pack@0.1.27', 'dsh-research-skills@0.1.12', 'dsh-grant-cn@0.2.1',
    'dsh-nsfc-form-check@0.2.23', 'dsh-irb@0.1.12', 'dsh-dmp@0.1.12', 'dsh-dataset-card@0.1.12',
    'dsh-lit-harvest@0.1.11', 'dsh-sr-ledger@0.2.12', 'dsh-meta-analysis@0.1.15',
    'dsh-deliverables@0.1.2', root,
  ]
  for (const spec of specs) run(['plugin', '--profile', profile, 'add', spec])
  const config = run(['--profile', profile, '--dump-config'])
  for (const id of ['dsh-academic-workbench', 'dsh-research-pack', 'dsh-research-skills', 'dsh-grant-cn', 'dsh-nsfc-form-check', 'dsh-irb', 'dsh-dmp', 'dsh-dataset-card', 'dsh-lit-harvest', 'dsh-sr-ledger', 'dsh-meta-analysis', 'dsh-deliverables']) {
    if (!config.includes(`id: ${id}`)) throw new Error(`missing plugin row: ${id}`)
  }
  if (!config.includes('id: preset-science')) throw new Error('missing preset-science row')
  console.log('PASS academic profile install')
} finally {
  rmSync(home, { recursive: true, force: true })
}
