import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Pokey from './pokey'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Pokey />
    </>
  )
}

export default App
