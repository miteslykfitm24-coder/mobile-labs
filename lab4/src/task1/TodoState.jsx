import { useState } from 'react'
import TodoView from '../TodoView.jsx'

// Завдання 1: список справ зберігається у стані через useState
// Кожна справа: { id, text, checked }
export default function TodoState() {
  const [todos, setTodos] = useState([])

  const addTodo = text => {
    setTodos([...todos, { id: Date.now(), text, checked: false }])
  }

  const toggleTodo = id => {
    setTodos(todos.map(t => (t.id === id ? { ...t, checked: !t.checked } : t)))
  }

  const deleteTodo = id => {
    setTodos(todos.filter(t => t.id !== id))
  }

  return <TodoView title="My TODO App (useState)" todos={todos} onAdd={addTodo} onToggle={toggleTodo} onDelete={deleteTodo} />
}
