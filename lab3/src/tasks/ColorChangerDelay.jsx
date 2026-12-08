import { useEffect, useState } from 'react'
import { colors } from './ColorChanger.jsx'
import './tasks.css'

// Завдання 6*: затримка задається користувачем у полі введення
export default function ColorChangerDelay() {
  const [index, setIndex] = useState(0)
  const [delaySeconds, setDelaySeconds] = useState(5) // затримка в секундах

  const handleDelayChange = e => {
    const value = Number(e.target.value)
    if (value >= 1) setDelaySeconds(value) // не дозволяємо 0 і від'ємні значення
  }

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(prev => (prev + 1) % colors.length)
    }, delaySeconds * 1000)
    // при зміні delaySeconds старий інтервал очищується і створюється новий
    return () => clearInterval(id)
  }, [delaySeconds])

  return (
    <div className="color-area" style={{ backgroundColor: colors[index] }}>
      <div>Колір {index + 1} з {colors.length}: {colors[index]}</div>
      <label style={{ fontSize: 18, marginTop: 16 }}>
        Інтервал (с):{' '}
        <input type="number" min="1" value={delaySeconds} onChange={handleDelayChange} />
      </label>
    </div>
  )
}
