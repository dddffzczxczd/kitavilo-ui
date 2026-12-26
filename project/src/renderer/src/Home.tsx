import { Button, Empty } from 'kitavilo-ui'

export default function Home({ title, onSettings }: { title: string; onSettings: () => void }) {
  return <div className="home">
    <Empty title={`欢迎使用 ${title}`} actions={<Button onClick={onSettings}>外观设置</Button>}>
      可以根据使用习惯调整主题和侧栏。
    </Empty>
  </div>
}
