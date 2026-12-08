// Редюсер списку справ: обробляє дії ADD_TODO, TOGGLE_TODO, DELETE_TODO
// (LOAD_TODOS — завантаження збереженого списку, використовується в завданні 3)
export function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.text, checked: false }]
    case 'TOGGLE_TODO':
      return state.map(t => (t.id === action.id ? { ...t, checked: !t.checked } : t))
    case 'DELETE_TODO':
      return state.filter(t => t.id !== action.id)
    case 'LOAD_TODOS':
      return action.todos
    default:
      return state
  }
}
