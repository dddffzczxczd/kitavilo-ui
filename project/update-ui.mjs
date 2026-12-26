import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const repository = 'dddffzczxczd/kitavilo-ui'
export const releases = `https://github.com/${repository}/releases`
export const asset = 'kitavilo-ui.tgz'

// Keep the versioned URL in both manifests. A moving URL can break npm ci integrity checks.
export async function packageUrl(version, request = fetch) {
  if (version === undefined) {
    const response = await request(`${releases}/latest`, {
      redirect: 'manual', signal: AbortSignal.timeout(30000)
    })
    const location = new URL(response.headers.get('location') || '', releases).href
    const prefix = `${releases}/tag/v`
    if (response.status !== 302 || !location.startsWith(prefix)) {
      throw Error(`无法找到最新正式版（HTTP ${response.status}），请检查 ${releases}`)
    }
    version = location.slice(prefix.length)
  }
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw Error('版本号格式应为 0.1.0')
  return `${releases}/download/v${version}/${asset}`
}

if (import.meta.main) {
  const cwd = import.meta.dirname
  const project = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
  if (project.dependencies['kitavilo-ui'] === 'file:../library') {
    throw Error('仓库内模板保留本地联调，请在生成的独立项目中更新。')
  }
  const url = await packageUrl(process.argv[2])
  execFileSync(process.execPath, [process.env.npm_execpath, 'install', url, '--no-audit', '--no-fund'],
    { cwd, stdio: 'inherit' })
  console.log('已安装', url)
}
