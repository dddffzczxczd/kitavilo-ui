import { createRoot } from 'react-dom/client'
import App from './App'
import './style.css'

declare const __APP_TITLE__: string

document.title = __APP_TITLE__
document.documentElement.classList.toggle('dark', localStorage.getItem('theme') === 'dark')
createRoot(document.getElementById('root')!).render(<App title={document.title} />)
