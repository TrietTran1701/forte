import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { config as loadEnv } from 'dotenv'

loadEnv()

const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || ''

if (!databaseUrl.startsWith('postgres')) {
  process.exit(0)
}

const payloadBin = path.resolve('node_modules/.bin/payload')
const result = spawnSync(payloadBin, ['migrate'], {
  stdio: 'inherit',
  env: process.env,
})

process.exit(result.status ?? 1)
