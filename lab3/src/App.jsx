// ЛР3. Використання хуків (Hooks)
// Виконала: Теслик Марія, ІНб-2-24-4.0д
import Shell from './Shell.jsx'
import ToggleText from './tasks/ToggleText.jsx'
import DisabledButton from './tasks/DisabledButton.jsx'
import Dice from './tasks/Dice.jsx'
import Notepad from './tasks/Notepad.jsx'
import ColorChanger from './tasks/ColorChanger.jsx'
import ColorChangerDelay from './tasks/ColorChangerDelay.jsx'

const tasks = [
  { name: 'Показати/сховати', component: ToggleText },
  { name: 'Доступність кнопки', component: DisabledButton },
  { name: 'Кидок кубика', component: Dice },
  { name: 'Блокнот', component: Notepad },
  { name: 'Зміна фону', component: ColorChanger },
  { name: 'Динамічний інтервал*', component: ColorChangerDelay },
]

export default function App() {
  return <Shell title="ЛР3 · Hooks" tasks={tasks} />
}
