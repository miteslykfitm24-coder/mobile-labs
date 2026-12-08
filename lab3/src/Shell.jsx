import { useEffect, useState } from 'react'
import './Shell.css'

// Оболонка лабораторної: вкладки із завданнями, перемикання через #taskN в адресі
export default function Shell({ title, tasks }) {
  const getTask = () => {
    const n = parseInt(window.location.hash.replace('#task', ''), 10)
    return n >= 1 && n <= tasks.length ? n : 1
  }
  const [current, setCurrent] = useState(getTask)

  useEffect(() => {
    const onHash = () => setCurrent(getTask())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Task = tasks[current - 1].component
  return (
    <div className="shell">
      <header className="shell-header">
        <div className="shell-title">{title}</div>
        <nav>
          {tasks.map((t, i) => (
            <a key={t.name} href={`#task${i + 1}`} className={current === i + 1 ? 'active' : ''}>
              {i + 1}. {t.name}
            </a>
          ))}
        </nav>
        <div className="shell-author">Теслик Марія, ІНб-2-24-4.0д</div>
      </header>
      <main className="shell-main">
        <Task />
      </main>
    </div>
  )
}
