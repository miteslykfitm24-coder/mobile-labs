import { useState } from 'react'
import './tasks.css'

// Завдання 2: кнопка недоступна, поки поле порожнє (керований input)
export default function DisabledButton() {
  const [text, setText] = useState('')

  return (
    <div className="box">
      <h2>Доступність кнопки</h2>
      <div className="row">
        <input
          className="input"
          placeholder="Введіть текст..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button className="btn" disabled={text.length === 0} onClick={() => alert(`Ви ввели: ${text}`)}>
          Надіслати
        </button>
      </div>
      <p>{text.length === 0 ? 'Кнопка недоступна: поле порожнє' : `Символів у полі: ${text.length}`}</p>
    </div>
  )
}
