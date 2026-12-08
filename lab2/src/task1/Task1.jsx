import './Task1.css'

// Спосіб 1: вбудовані стилі — об'єкт JS передається в атрибут style
const inlineStyle = {
  color: '#61dafb',
  backgroundColor: '#20232a',
  fontSize: '48px',
  fontWeight: 'bold',
  padding: '24px 48px',
  borderRadius: '16px',
}

export default function Task1() {
  return (
    <div className="task1-center">
      <h1 style={inlineStyle}>React is cool!</h1>
      {/* Спосіб 2: CSS-файл та ім'я класу через className */}
      <h1 className="task1-title">React is cool!</h1>
    </div>
  )
}
