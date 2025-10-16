import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SortableTable from './SortableTable'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <SortableTable/>
    </>
  )
}

export default App
