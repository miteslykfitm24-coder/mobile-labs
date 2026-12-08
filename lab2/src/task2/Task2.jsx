import { users } from '../users.js'

// Виводимо всі імена з масиву users за допомогою map; key — унікальний id
export default function Task2() {
  return (
    <div>
      <h2>Користувачі</h2>
      <ul style={{ fontSize: 20, lineHeight: 1.8 }}>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}
