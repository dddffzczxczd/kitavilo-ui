# Kitavilo UI

面向 React 桌面应用的组件库。可以用 `AppShell` 搭建导航和页面布局，用 `Button`、`Switch` 等控件处理交互，也可以直接使用内置的浅色和深色主题。

**已有 React 项目**可以直接安装下方的发布包。**从零搭建 Electron 应用**可以从 [Kitavilo Project](https://github.com/dddffzczxczd/kitavilo-project) 开始，模板已配置 TypeScript、窗口、侧栏和主题切换。

[最新正式版](https://github.com/dddffzczxczd/kitavilo-ui/releases/latest) · [全部版本](https://github.com/dddffzczxczd/kitavilo-ui/releases) · [查看完整应用示例](https://github.com/dddffzczxczd/kitavilo-project/blob/main/src/renderer/src/App.tsx)

## 安装 v0.1.0

在应用的 `package.json` 所在目录运行以下命令。这个仓库提供编译好的组件包和发布工作流，无需克隆或在这里执行 `npm ci`。

```sh
npm install https://github.com/dddffzczxczd/kitavilo-ui/releases/download/v0.1.0/kitavilo-ui.tgz
```

- React 和 React DOM 都需要满足 `^19.2.0`。可用 `npm ls react react-dom` 检查版本。
- 使用 Vite、electron-vite 或支持 ESM、CSS 和 Worker 资源的构建工具。Electron 应用在渲染进程中导入控件。
- 包内包含 TypeScript 类型声明。公开下载无需配置私有 npm 源。

## 第一个组件

把下面的组件放进 `App.tsx`。点击开关后，按钮文字和可用状态会一起变化。

```tsx
import { useState } from 'react'
import { Button, Switch } from 'kitavilo-ui'

export default function App() {
  const [enabled, setEnabled] = useState(false)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Switch checked={enabled} onChange={setEnabled}>允许编辑</Switch>
      <Button disabled={!enabled} onClick={() => setEnabled(false)}>
        {enabled ? '结束编辑' : '只读模式'}
      </Button>
    </div>
  )
}
```

从 `kitavilo-ui` 入口导入时会自动加载样式。控件的值由应用管理，数据请求和保存逻辑可以放在回调中。

## 切换主题

```tsx
import { Switch, useTheme } from 'kitavilo-ui'

export function ThemeSwitch() {
  const { dark, toggle } = useTheme()
  return <Switch checked={dark} onChange={() => toggle()}>深色模式</Switch>
}
```

如果需要记住偏好，切换时保存主题，在首次渲染前恢复根元素的 `dark` 类。可以对照模板的 [切换逻辑](https://github.com/dddffzczxczd/kitavilo-project/blob/main/src/renderer/src/App.tsx) 和 [启动入口](https://github.com/dddffzczxczd/kitavilo-project/blob/main/src/renderer/src/index.tsx)。

## 更新与回退

1. 在 [Releases](https://github.com/dddffzczxczd/kitavilo-ui/releases) 选择目标版本，复制该版本的 `kitavilo-ui.tgz` 附件链接。
2. 用该链接替换安装命令中的地址，重新运行 `npm install`。降级时使用旧版本的附件链接。
3. 运行应用自己的构建和测试，一起提交 `package.json` 和 `package-lock.json`。其他环境使用 `npm ci` 复现。

依赖地址应包含具体版本号。若使用始终指向最新版的下载地址，附件变化后可能无法通过锁文件的完整性校验。使用初始项目时也可以直接运行 [模板的更新命令](https://github.com/dddffzczxczd/kitavilo-project#更新组件库)。

## 常见问题

| 现象 | 检查方法 |
| --- | --- |
| 安装时出现 404 或超时 | 确认目标版本有同名附件，并检查终端能否访问 GitHub Releases 和 npm 源。 |
| 提示 Invalid hook call | 先检查 Hook 的调用位置，再用 `npm ls react react-dom` 排查重复安装。本地链接时可在 Vite 的 `resolve.dedupe` 中加入 `react` 和 `react-dom`。 |
| 控件没有样式 | 检查是否从包入口导入，并确认构建工具会处理依赖中的 CSS。 |
