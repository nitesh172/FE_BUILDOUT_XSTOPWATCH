import { useEffect, useState } from "react"
import "./App.css"

function App() {
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)

  const start = () => setRunning((prev) => !prev)
  const reset = () => {
    setRunning(false)
    setTime(0)
  }

  useEffect(() => {
    let interval
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10)
      }, 10)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [running])

  const formatTime = (ms) => {
    const minutes = Math.floor((ms / 60000) % 60)
    const seconds = Math.floor((ms / 1000) % 60)

    const m = minutes < 10 ? `0${minutes}` : minutes
    const s = seconds < 10 ? `0${seconds}` : seconds

    return `${m}:${s}`
  }

  return (
    <>
      <h1>Stopwatch</h1>
      <p>Time: {formatTime(time)}</p>
      <button onClick={start} type="button">
        {running ? "Stop" : "Start"}
      </button>
      <button onClick={reset} type="button">
        Reset
      </button>
    </>
  )
}

export default App
