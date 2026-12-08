// ЛР2. Основи React — рендеринг елементів та компоненти
// Виконала: Теслик Марія, ІНб-2-24-4.0д
import Shell from './Shell.jsx'
import Task1 from './task1/Task1.jsx'
import Task2 from './task2/Task2.jsx'
import Task3 from './task3/Task3.jsx'
import Task4 from './task4/Task4.jsx'
import Task5 from './task5/Task5.jsx'

const tasks = [
  { name: 'JSX і стилі', component: Task1 },
  { name: 'Список users', component: Task2 },
  { name: 'Композиція', component: Task3 },
  { name: 'Умовний рендеринг', component: Task4 },
  { name: 'Події', component: Task5 },
]

export default function App() {
  return <Shell title="ЛР2 · React" tasks={tasks} />
}
