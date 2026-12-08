import { useState } from 'react'
import './tasks.css'

// Завдання 1: стан isVisible керує показом тексту і написом на кнопці
export default function ToggleText() {
  const [isVisible, setIsVisible] = useState(true)

  return (
    <div className="box">
      <h2>Показати / сховати елемент</h2>
      <button className="btn" onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Hide Element Below' : 'Show Element Below'}
      </button>
      {isVisible && <div className="text-block">Цей текст можна сховати або показати кнопкою вище.</div>}
    </div>
  )
}
