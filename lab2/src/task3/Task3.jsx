import { users } from '../users.js'
import UserCard from './UserCard.jsx'

// Батьківський компонент: перебирає масив і передає кожного user у UserCard через props
export default function Task3() {
  return (
    <div>
      <h2>Композиція компонентів</h2>
      <p className="legend">Рамка: золота — адміністратор, синя — модератор, зелена — користувач, сіра — заблокований</p>
      <div className="user-cards">
        {users.map(user => <UserCard key={user.id} user={user} />)}
      </div>
    </div>
  )
}
