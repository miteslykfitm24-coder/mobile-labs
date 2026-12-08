// Компонент однієї справи: чекбокс, текст і кнопка видалення
export default function Todo({ todo, onToggle, onDelete }) {
  return (
    <li className="list-group-item d-flex align-items-center">
      <input
        type="checkbox"
        className="form-check-input me-2"
        id={`todo-${todo.id}`}
        checked={todo.checked}
        onChange={() => onToggle(todo.id)}
      />
      <label htmlFor={`todo-${todo.id}`} className="flex-grow-1">
        <span className={todo.checked ? 'text-success text-decoration-line-through' : ''}>{todo.text}</span>
      </label>
      <button className="btn btn-danger btn-sm" onClick={() => onDelete(todo.id)}>delete</button>
    </li>
  )
}
