import { useState } from 'react'
import { House, Moon, Settings, Sun } from 'lucide-react'
import { AppShell, Button, KitaviloLogo, Switch, useTheme } from 'kitavilo-ui'
import Home from './Home'

const items = [
  { id: 'home', label: '首页', icon: House },
  { id: 'settings', label: '外观设置', icon: Settings }
]

export default function App({ title }: { title: string }) {
  const [active, select] = useState('home')
  const [collapsed, collapse] = useState(false)
  const { dark, toggle } = useTheme()
  const themeLabel = dark ? '切换到浅色模式' : '切换到深色模式'

  function changeTheme() {
    toggle()
    localStorage.setItem('theme', dark ? 'light' : 'dark')
  }

  return <AppShell brand={title} brandIcon={KitaviloLogo} homeId="home" items={items}
    active={active} onSelect={select} collapsed={collapsed} onCollapsedChange={collapse}
    actions={<Button variant="ghost" onClick={changeTheme} aria-label={themeLabel} title={themeLabel}>
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>}>
    <main>
      {active === 'home'
        ? <Home title={title} onSettings={() => select('settings')} />
        : <div className="preferences">
            <Switch checked={dark} onChange={changeTheme}>深色模式</Switch>
            <Switch checked={collapsed} onChange={collapse}>收起侧栏</Switch>
          </div>}
    </main>
  </AppShell>
}
