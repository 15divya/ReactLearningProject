import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
let [counter, setCounter] = useState(0);  
function addvalue(){
     setCounter(counter + 1);
  }
  function descvalue(){
     setCounter(counter - 1);
  }
  return (
    <>
      <div> Counter project</div>
      <h1> Counter Value: {counter}</h1>
      <button onClick={addvalue}>  Add Counter Value </button>
      <button onClick={descvalue}>  Decrease Counter Value </button>
    </>
  )
}
export default App
