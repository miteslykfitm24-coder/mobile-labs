import './UserCard.css'

// Колір рамки залежить від статусу (заблокований) або ролі користувача
function getBorderColor(user) {
  if (user.status === 'banned') return 'gray'
  if (user.role === 'admin') return 'gold'
  if (user.role === 'moderator') return 'royalblue'
  return 'green'
}

const roleNames = { admin: 'Адміністратор', moderator: 'Модератор', user: 'Користувач' }

export default function UserCard({ user }) {
  return (
    <div className="user-card" style={{ borderColor: getBorderColor(user) }}>
      <h3>{user.name}</h3>
      <p>Вік: {user.age}</p>
      <p>Роль: {roleNames[user.role]}</p>
    </div>
  )
}
