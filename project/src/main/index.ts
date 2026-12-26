import { app, BrowserWindow } from 'electron'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { name, productName } from '../../package.json'

app.setName(productName)
const profile = join(app.getPath('appData'), name)
mkdirSync(profile, { recursive: true })
app.setPath('userData', profile)
app.setPath('sessionData', profile)

function openWindow() {
  const win = new BrowserWindow({
    title: productName, width: 1150, height: 790, minWidth: 840, minHeight: 620,
    show: false, autoHideMenuBar: true,
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false }
  })
  const page = (!app.isPackaged && process.env.ELECTRON_RENDERER_URL)
    || pathToFileURL(join(__dirname, '../renderer/index.html')).href
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  win.webContents.on('will-navigate', (event, url) => {
    if (url !== new URL(page).href) event.preventDefault()
  })
  win.once('ready-to-show', () => win.show())
  return win.loadURL(page)
}

if (app.requestSingleInstanceLock()) {
  app.on('second-instance', () => {
    const win = BrowserWindow.getAllWindows()[0]
    if (win?.isMinimized()) win.restore()
    win?.focus()
  })
  app.whenReady().then(() => {
    app.on('activate', () => {
      if (!BrowserWindow.getAllWindows().length) void openWindow()
    })
    return openWindow()
  }).catch(error => {
    console.error(error)
    app.exit(1)
  })
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })
} else {
  app.quit()
}
