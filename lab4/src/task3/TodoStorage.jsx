import { useEffect, useReducer, useState } from 'react'
import TodoView from '../TodoView.jsx'
import { todoReducer } from '../todoReducer.js'

const STORAGE_KEY = 'todos'

// Читання збереженого списку (з захистом від пошкоджених даних)
function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch (e) {
    return []
  }
}

// Завдання 3: список зберігається в Local Storage і відновлюється після перезавантаження
export default function TodoStorage() {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [loaded, setLoaded] = useState(false) // чи вже прочитали дані зі сховища

  // 1) Ініціалізація: один раз після першого рендеру читаємо список з Local Storage
  useEffect(() => {
    dispatch({ type: 'LOAD_TODOS', todos: loadTodos() })
    setLoaded(true)
  }, [])

  // 2) Збереження: після кожної зміни todos записуємо список у Local Storage
  //    (поки дані не прочитані, нічого не пишемо, щоб не затерти збережене порожнім масивом)
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos, loaded])

  return (
    <TodoView
      title="My TODO App (Local Storage)"
      todos={todos}
      onAdd={text => dispatch({ type: 'ADD_TODO', text })}
      onToggle={id => dispatch({ type: 'TOGGLE_TODO', id })}
      onDelete={id => dispatch({ type: 'DELETE_TODO', id })}
    />
  )
}
