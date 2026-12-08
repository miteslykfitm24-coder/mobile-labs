import { users } from '../users.js'
import UserCard from './UserCard.jsx'

export default function Task5() {
  // Обробник активації користувача
  const handleActivateUser = (userId, userName) => {
    alert(`Користувач ${userName} (ID: ${userId}) активований!`)
  }
  // Обробник блокування користувача
  const handleBanUser = (userId, userName) => {
    alert(`Користувач ${userName} (ID: ${userId}) заблокований!`)
  }
  // Обробник видалення користувача
  const handleDeleteUser = (userId, userName) => {
    alert(`Користувач ${userName} (ID: ${userId}) видалений!`)
  }

  return (
    <div>
      <h2>Передача функцій у дочірні компоненти</h2>
      <div className="user-cards">
        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onActivate={handleActivateUser}
            onBan={handleBanUser}
            onDelete={handleDeleteUser}
          />
        ))}
      </div>
    </div>
  )
}
