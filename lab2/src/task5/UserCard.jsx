import '../task3/UserCard.css'
import '../task4/UserCard4.css'
import './UserCard5.css'

function getBorderColor(user) {
  if (user.status === 'banned') return 'gray'
  if (user.role === 'admin') return 'gold'
  if (user.role === 'moderator') return 'royalblue'
  return 'green'
}

const roleNames = { admin: 'Адміністратор', moderator: 'Модератор', user: 'Користувач' }

// Картка отримує функції-обробники від батька через props: onActivate, onBan, onDelete
export default function UserCard({ user, onActivate, onBan, onDelete }) {
  const isActive = user.status === 'active'
  const isBanned = user.status === 'banned'
  const roleIcon = user.role === 'admin' ? '👑' : user.role === 'moderator' ? '🛡️' : null

  return (
    <div className={`user-card ${isBanned ? 'banned' : ''}`} style={{ borderColor: getBorderColor(user) }}>
      <h3>
        {roleIcon && <span className="icon">{roleIcon}</span>}
        {user.name}
      </h3>
      {isBanned && <div className="banned-label">ЗАБЛОКОВАНО</div>}
      <p>Вік: {user.age}</p>
      <p>Роль: {roleNames[user.role]}</p>
      {isActive && user.age > 25 && <div className="premium">Преміум користувач</div>}
      {isBanned && <p className="reason">Причина блокування: {user.banReason || 'порушення правил'}</p>}

      <div className="actions">
        {/* Стрілкова функція потрібна, щоб передати параметри і не викликати обробник одразу */}
        {user.status === 'inactive' && (
          <button className="btn green" onClick={() => onActivate(user.id, user.name)}>Активувати</button>
        )}
        <button className="btn orange" onClick={() => onBan(user.id, user.name)}>Заблокувати</button>
        <button className="btn red" onClick={() => onDelete(user.id, user.name)}>Видалити</button>
      </div>
    </div>
  )
}
