import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {

  const [newcount, setNewCount] = useState(0)
  const [isDark, setIsDark] = useState(false)
  const [userInput, setUserInput] = useState("")
  const [todos, setTodos] = useState([])

  const handleToglleTheme = () => {
    document.body.classList.toggle('dark')
    setIsDark(!isDark)
  }

  const handleIncrease = () => setNewCount(newcount + 1)
  const handledecrease = () => setNewCount(newcount - 1)
  const handleReset = () => setNewCount(0)

  const handleAddTodo = () => {
    if (!userInput.trim()) return
    setTodos(prev => [...prev, userInput])
    setUserInput('')
  }

  return (
    <div className="app-wrapper">

      {/* THEME BUTTON */}
      <button className="theme-toggle" onClick={handleToglleTheme}>
        {isDark ? '☀ Light' : '☾ Dark'}
      </button>

      {/* LEFT PANEL */}
      <div className="left-panel">

        {/* COUNTER */}
        <div className="counter-section">
          <h1>{newcount}</h1>

          <div className="counter-controls">
            <button onClick={handleIncrease}>+</button>
            <button onClick={handledecrease}>-</button>
            <button onClick={handleReset}>reset</button>
          </div>
        </div>

        {/* TODO */}
        <div className="todo-section">
          <div className="todo-input-row">
            <input
              type="text"
              placeholder="enter"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
            />
            <button onClick={handleAddTodo}>submit</button>
          </div>

          <ul>
            {todos.map((todo, i) => (
              <li key={i}>{todo}</li>
            ))}
          </ul>
        </div>

      </div>

      {/* RIGHT PANEL (CARDS) */}
      <div className="cards-panel">

        <Card
          title='AI'
          image="https://online.jwu.edu/wp-content/uploads/2024/03/JWU_March_Applications_AI.jpg"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta consequuntur, vitae quasi dolores omnis minima tempore iste doloribus necessitatibus vel."
        />


        <Card
          title='კატები კოსმოსში'
          image="https://image-generator.com/assets/img/ai-generated-image-main.png"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta consequuntur, vitae quasi dolores omnis minima tempore iste doloribus necessitatibus vel."
        />


      </div>

    </div>
  )
}

export default App