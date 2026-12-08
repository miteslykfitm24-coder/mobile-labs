import { useState } from 'react'
import Todo from './Todo.jsx'

// Спільна розмітка застосунку; сам стан передається ззовні (з кожного завдання)
export default function TodoView({ title, todos, onAdd, onToggle, onDelete }) {
  const [text, setText] = useState('')

  const handleAdd = () => {
    if (text.trim() === '') return
    onAdd(text.trim())
    setText('')
  }

  return (
    <div className="container" style={{ maxWidth: 720 }}>
      <h1 className="mt-2">{title}</h1>
      <div className="mb-3">
        <span className="me-3">Item count: <b>{todos.length}</b></span>
        <span>Unchecked count: <b>{todos.filter(t => !t.checked).length}</b></span>
      </div>
      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Нова справа..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
        />
        <button className="btn btn-primary" onClick={handleAdd}>New TODO</button>
      </div>
      <ul className="list-group">
        {todos.map(todo => (
          <Todo key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </ul>
      {todos.length === 0 && <p className="text-muted">Список порожній</p>}
    </div>
  )
}
