import { useEffect, useState } from 'react'
import './tasks.css'

export const colors = ['#e74c3c', '#f39c12', '#27ae60', '#2980b9', '#8e44ad']

// Завдання 5: фон змінюється кожні 5 секунд
export default function ColorChanger() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      // оновлення через попереднє значення; % дає циклічність
      setIndex(prev => (prev + 1) % colors.length)
    }, 5000)
    // очищення інтервалу при розмонтуванні компонента
    return () => clearInterval(id)
  }, [])

  return (
    <div className="color-area" style={{ backgroundColor: colors[index] }}>
      <div>Колір {index + 1} з {colors.length}: {colors[index]}</div>
      <div style={{ fontSize: 16, marginTop: 8 }}>Зміна кожні 5 секунд</div>
    </div>
  )
}
