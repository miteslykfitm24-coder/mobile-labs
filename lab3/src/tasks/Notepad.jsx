import { useReducer, useState } from 'react'
import './tasks.css'

// Редюсер для списку нотаток: додавання та очищення
function notesReducer(state, action) {
  switch (action.type) {
    case 'ADD_NOTE':
      return [...state, { id: Date.now(), text: action.text }]
    case 'CLEAR_NOTES':
      return []
    default:
      return state
  }
}

// Завдання 4: useState — текст у полі, useReducer — список нотаток
export default function Notepad() {
  const [text, setText] = useState('')
  const [notes, dispatch] = useReducer(notesReducer, [])

  const addNote = () => {
    if (text.trim() === '') return
    dispatch({ type: 'ADD_NOTE', text: text.trim() })
    setText('')
  }

  return (
    <div className="box">
      <h2>Блокнот</h2>
      <div className="row">
        <input
          className="input"
          placeholder="Нова нотатка..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addNote()}
        />
        <button className="btn" onClick={addNote}>Додати</button>
        <button className="btn red" onClick={() => dispatch({ type: 'CLEAR_NOTES' })}>Видалити всі</button>
      </div>
      {notes.length === 0 ? <p>Нотаток поки немає</p> : (
        <ul className="notes">
          {notes.map(note => <li key={note.id}>{note.text}</li>)}
        </ul>
      )}
    </div>
  )
}
