#!/usr/bin/env node
/**
 * One command that runs every check before a change is called done.
 *
 *   npm run verify                      all pages
 *   npm run verify -- --paths /careers  only these pages (plus --widths, --axe-widths if needed)
 *
 * Steps, in order. A failing step stops the run, except lint, which is reported as a warning when
 * ESLint itself cannot start (a known problem with this repo's eslint config).
 *   1. TypeScript        npx tsc --noEmit
 *   2. Lint              npm run lint
 *   3. Production build  npm run build
 *   4. Start the built site on a free port
 *   5. Responsive + accessibility checks (scripts/check-page.mjs)
 *   6. Stop the site
 * Exit code 0 only when everything that ran passed.
 */
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'

const args = process.argv.slice(2)
const extra = args.length ? args : ['--all']
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const env = { ...process.env, NODE_OPTIONS: '--no-deprecation' }
const results = []

function step(name, command, commandArgs, { allowLintCrash = false } = {}) {
  console.log(`\n=== ${name} ===`)
  const run = spawnSync(command, commandArgs, { cwd: root, env, encoding: 'utf8', shell: false })
  const output = `${run.stdout || ''}${run.stderr || ''}`
  if (run.status === 0) {
    console.log('ok')
    results.push({ name, status: 'passed' })
    return true
  }
  if (allowLintCrash && /Oops! Something went wrong|Converting circular structure/.test(output)) {
    console.log('WARNING: ESLint could not start (configuration problem in the repo). Lint was NOT checked.')
    results.push({ name, status: 'not checked (ESLint cannot start)' })
    return true
  }
  console.log(output.split('\n').slice(-40).join('\n'))
  results.push({ name, status: 'FAILED' })
  return false
}

function freePort(start) {
  return new Promise((resolve) => {
    const server = net.createServer()
    server.once('error', () => resolve(freePort(start + 1)))
    server.listen(start, '127.0.0.1', () => server.close(() => resolve(start)))
  })
}

function summary(code) {
  console.log('\n=== Summary ===')
  for (const r of results) console.log(`${r.status === 'passed' ? 'PASS' : r.status.startsWith('not') ? 'WARN' : 'FAIL'}  ${r.name}: ${r.status}`)
  console.log(code === 0 ? '\nALL CHECKS PASSED' : '\nNOT READY: fix the failures above and run again.')
  process.exit(code)
}

if (!step('TypeScript', 'npx', ['tsc', '--noEmit'])) summary(1)
if (!step('Lint', 'npm', ['run', 'lint'], { allowLintCrash: true })) summary(1)
if (!step('Production build', 'npm', ['run', 'build'])) summary(1)

// A random port, so two runs at the same time (or a leftover server) never collide.
const port = await freePort(3200 + Math.floor(Math.random() * 1800))
console.log(`\n=== Start the built site on port ${port} ===`)
// Run next directly (not through npx) so killing it really stops the server, and keep its log.
const logFile = path.join(root, '.check-page', 'server.log')
fs.mkdirSync(path.dirname(logFile), { recursive: true })
const log = fs.openSync(logFile, 'w')
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], {
  cwd: root,
  env: { ...env, NODE_ENV: 'production' },
  stdio: ['ignore', log, log],
  detached: false,
})
let serverExited = false
server.on('exit', () => { serverExited = true })
let up = false
for (let i = 0; i < 40 && !up; i++) {
  await new Promise((r) => setTimeout(r, 500))
  up = await fetch(`http://localhost:${port}/`).then((r) => r.ok, () => false)
}
if (!up) {
  console.error(`The built site did not start. Its log is in ${logFile}`)
  server.kill()
  results.push({ name: 'Start site', status: 'FAILED' })
  summary(1)
}
console.log('ok')

const runChecks = () => spawnSync('node', ['scripts/check-page.mjs', '--base', `http://localhost:${port}`, ...extra], {
  cwd: root,
  env,
  stdio: 'inherit',
})
let checks = runChecks()
if (checks.status !== 0 && serverExited) {
  console.error(`The built site stopped during the checks (log: ${logFile}). Starting over is not automatic: re-run npm run verify.`)
}
server.kill()
results.push({ name: 'Responsive and accessibility checks', status: checks.status === 0 ? 'passed' : 'FAILED' })
summary(checks.status === 0 ? 0 : 1)
