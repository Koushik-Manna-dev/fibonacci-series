import { useState } from 'react'
import './App.css'

function App() {
  const [current, setCurrent] = useState(0)
  const [next, setNext] = useState(1)


  const fibIncrease = () =>{
    setCurrent(next)
    setNext(current + next)
  }

  const fibdecrease = () =>{
    setNext(current)
    setCurrent(next - current)
  }

  const Refresh = () =>{
    setCurrent(0)
    setNext(1)
  }

  return (
    <>
      <div className="card">
        <button onClick={fibdecrease}>
          -
        </button>
        <span style={{"padding": "0 10px 0 10px", "margin": "0 10px 0 10px" }}>{current}</span>
        <button onClick = {fibIncrease }>
          +
        </button>
        <p>
          <button onClick={Refresh}> Refresh</button>
        </p>
      </div>
    </>
  )
}

export default App
