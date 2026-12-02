import { existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

if (process.env.HUSKY === '0' || process.env.NODE_ENV === 'production' || ['true', '1'].includes(process.env.CI) || !existsSync('.git')) process.exit(0)
const { default: husky } = await import('husky')
const result = husky()
if (result) { console.error(result); process.exit(1) }
execFileSync('git', ['config', '--local', 'commit.template', resolve('.gitmessage')])
