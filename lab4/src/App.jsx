// ЛР4. Вебзастосунок «Список справ» (основа — TODO App з ЛР18)
// Виконала: Теслик Марія, ІНб-2-24-4.0д
import Shell from './Shell.jsx'
import TodoState from './task1/TodoState.jsx'
import TodoReducer from './task2/TodoReducer.jsx'
import TodoStorage from './task3/TodoStorage.jsx'

const tasks = [
  { name: 'useState', component: TodoState },
  { name: 'useReducer', component: TodoReducer },
  { name: 'Local Storage + useEffect', component: TodoStorage },
]

export default function App() {
  return <Shell title="ЛР4 · TODO" tasks={tasks} />
}
