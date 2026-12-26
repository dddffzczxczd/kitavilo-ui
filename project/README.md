# Kitavilo Project

基于 Electron、React、TypeScript 和 [Kitavilo UI](https://github.com/dddffzczxczd/kitavilo-ui) 的桌面应用模板。包含首页、侧栏、面包屑和深浅主题切换。

## 启动

使用 Node.js 24 和 npm，在项目根目录运行以下命令。首次安装需要访问 npm、GitHub Releases 和 Electron 下载服务。

```sh
npm ci
npm run dev
```

组件库通过公开的 GitHub Release 安装，无需登录或配置私有 npm 源。

## 创建自己的应用

把下面的包名和窗口标题换成你的项目名称。不同应用应使用不同的包名，避免共用 Electron 本地数据目录。

```sh
npm pkg set name=my-app productName="我的应用"
npm install --package-lock-only
```

| 修改内容 | 文件 |
| --- | --- |
| 首页 | [Home.tsx](src/renderer/src/Home.tsx) |
| 导航、页面和主题 | [App.tsx](src/renderer/src/App.tsx) |
| 页面样式 | [style.css](src/renderer/src/style.css) |
| 窗口行为 | [主进程入口](src/main/index.ts) |

## 更新组件库

```sh
npm run update:ui
npm test
```

更新命令会获取最新正式版并写入具体版本地址。测试通过后一起提交 `package.json` 和 `package-lock.json`。如需回退，运行 `npm run update:ui -- 0.1.0`。

## 构建和验证

使用 `npm run check` 检查类型，`npm test` 构建并检查导航、键盘操作和主题。使用 `npm run build` 构建到 `out/`，再用 `npm start` 运行。构建命令不生成安装程序。
