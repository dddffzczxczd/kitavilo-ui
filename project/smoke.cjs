const assert = require('node:assert/strict')
const { app, BrowserWindow } = require('electron')
const { join } = require('node:path')
const { writeFileSync, mkdirSync } = require('node:fs')
const { once } = require('node:events')
const { productName } = require('./package.json')

app.setPath('userData', require('node:fs').mkdtempSync(join(app.getPath('temp'), 'project-test-')))

async function test() {
  const win = new BrowserWindow({
    show: false, useContentSize: true, width: 840, height: 620,
    webPreferences: { sandbox: true, contextIsolation: true, backgroundThrottling: false }
  })
  const page = win.webContents
  const run = expression => page.executeJavaScript(expression)
  const frame = () => run('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))')
  async function click(selector) {
    await run(`document.querySelector(${JSON.stringify(selector)}).click()`)
    await frame()
  }
  async function checkTabOrder() {
    page.debugger.attach()
    try {
      await page.debugger.sendCommand('Emulation.setFocusEmulationEnabled', { enabled: true })
      await run("document.querySelector('button').focus()")
      for (const label of ['首页', '外观设置', '收起菜单', '切换到深色模式', '外观设置']) {
        for (const type of ['rawKeyDown', 'keyUp']) {
          await page.debugger.sendCommand('Input.dispatchKeyEvent', {
            type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9
          })
        }
        assert.equal(await run("document.activeElement.getAttribute('aria-label') || document.activeElement.textContent"), label)
      }
      assert(await run("document.activeElement.matches('main button')"))
    } finally {
      page.debugger.detach()
    }
  }
  async function checkLayout(theme) {
    assert.equal(await run("document.documentElement.classList.contains('dark')"), theme === 'dark')
    assert(await run('document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight'))
    assert.equal(await run("getComputedStyle(document.querySelector('[data-gt=app-shell]')).display"), 'grid')
    if (process.env.KITAVILO_UI_PREVIEW) {
      mkdirSync('images', { recursive: true })
      writeFileSync(`images/${theme}.png`, (await page.capturePage()).toPNG())
    }
  }
  await win.loadFile(join(__dirname, 'out/renderer/index.html'))
  await frame()
  assert.equal(await run('document.title'), productName)
  assert(await run('document.querySelector("main").textContent.includes(document.title)'))
  await checkLayout('light')
  await checkTabOrder()
  await click('[aria-label="收起菜单"]')
  assert(await run('!!document.querySelector("[aria-label=展开菜单]")'))
  await click('[aria-label="展开菜单"]')
  await click('main button')
  assert(await run('!!document.querySelector("button[aria-label=外观设置][aria-current=page]")'))
  await click('[role=switch]')
  assert.equal(await run('document.querySelector("[role=switch]").ariaChecked'), 'true')
  await checkLayout('dark')
  const loaded = once(page, 'did-finish-load')
  page.reload()
  await loaded
  await frame()
  assert(await run("document.documentElement.classList.contains('dark')"))
  await click('[aria-label="切换到浅色模式"]')
  await click('button[aria-label="外观设置"]')
  await click('button[aria-label="首页"]')
  assert(await run('!!document.querySelector("main [role=status]")'))
  assert.equal(await run("localStorage.getItem('theme')"), 'light')
  console.log('Template navigation, Tab order, sidebar, themes and 840×620 layout passed')
}

app.whenReady().then(test).then(() => app.exit(0)).catch(error => {
  console.error(error)
  app.exit(1)
})
