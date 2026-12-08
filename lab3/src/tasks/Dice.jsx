import { useState } from 'react'
import './tasks.css'

// Повертає випадкове ціле число від 1 до 6
const rollDice = () => Math.floor(Math.random() * 6) + 1

// Завдання 3: результати кидків зберігаються в масиві стану
export default function Dice() {
  const [rolls, setRolls] = useState([])

  const handleRoll = () => {
    // створюємо новий масив, а не змінюємо старий
    setRolls(prev => [...prev, rollDice()])
  }

  const last = rolls[rolls.length - 1]
  return (
    <div className="box">
      <h2>Кидок кубика</h2>
      <button className="btn" onClick={handleRoll}>Кинути кубик 🎲</button>
      <div className="dice-value">{last ?? '—'}</div>
      <p>Кількість кидків: {rolls.length}</p>
      <div className="history">
        {rolls.map((value, i) => <span key={i}>{value}</span>)}
      </div>
    </div>
  )
}
