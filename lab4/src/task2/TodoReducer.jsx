import { useReducer } from 'react'
import TodoView from '../TodoView.jsx'
import { todoReducer } from '../todoReducer.js'

// Завдання 2: замість прямого оновлення стану — виклик dispatch з об'єктом дії
export default function TodoReducer() {
  const [todos, dispatch] = useReducer(todoReducer, [])

  return (
    <TodoView
      title="My TODO App (useReducer)"
      todos={todos}
      onAdd={text => dispatch({ type: 'ADD_TODO', text })}
      onToggle={id => dispatch({ type: 'TOGGLE_TODO', id })}
      onDelete={id => dispatch({ type: 'DELETE_TODO', id })}
    />
  )
}
