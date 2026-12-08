import '../task3/UserCard.css'
import './UserCard4.css'

function getBorderColor(user) {
  if (user.status === 'banned') return 'gray'
  if (user.role === 'admin') return 'gold'
  if (user.role === 'moderator') return 'royalblue'
  return 'green'
}

const roleNames = { admin: 'Адміністратор', moderator: 'Модератор', user: 'Користувач' }

// Розширена картка: умовний рендеринг через &&, тернарний оператор та if
export default function UserCard({ user }) {
  const isActive = user.status === 'active'
  const isBanned = user.status === 'banned'

  let roleIcon = null
  if (user.role === 'admin') roleIcon = '👑'
  else if (user.role === 'moderator') roleIcon = '🛡️'

  return (
    <div className={`user-card ${isBanned ? 'banned' : ''}`} style={{ borderColor: getBorderColor(user) }}>
      <h3>
        {roleIcon && <span className="icon">{roleIcon}</span>}
        {user.name}
      </h3>
      {isBanned && <div className="banned-label">ЗАБЛОКОВАНО</div>}
      <p>Вік: {user.age}</p>
      <p>Роль: {roleNames[user.role]}</p>
      <p>Статус: {isActive ? 'активний' : isBanned ? 'заблокований' : 'неактивний'}</p>

      {isActive && user.age > 25 && <div className="premium">Преміум користувач</div>}
      {user.status === 'inactive' && <button className="activate-btn">Активувати</button>}
      {isBanned && <p className="reason">Причина блокування: {user.banReason || 'порушення правил'}</p>}
    </div>
  )
}
