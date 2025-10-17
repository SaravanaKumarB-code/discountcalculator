import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DiscountCalculator from './DiscountCalculator'

function App() {
  const [count, setCount] = useState(0)
  const [discontPrice, setDiscontPrice]= useState(0);
  
  return (
    <>
      <DiscountCalculator />
    </>
  )
}

export default App

