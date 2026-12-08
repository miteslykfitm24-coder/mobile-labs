import { users } from '../users.js'
import UserCard from './UserCard.jsx'

export default function Task4() {
  return (
    <div>
      <h2>Умовний рендеринг</h2>
      <div className="user-cards">
        {users.map(user => <UserCard key={user.id} user={user} />)}
      </div>
    </div>
  )
}
