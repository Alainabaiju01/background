
import './App.css'
import { useState } from 'react'


function App() {
  const [color,setcolor]=useState('white')

  const changecolor=()=>
  {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`
    setcolor(randomColor)    
  }

  return (
    <>
      <div style={{minHeight:'90vh',backgroundColor:color}} className="d-flex justify-content-center align-items-center p-4 m-4">
        <div className=" d-flex   ">
           <h1 className='m-4'>Change background</h1>
           <button onClick={changecolor} className='btn btn-success m-4'>Change</button>

        </div>
       
      </div>
    </>
  )
}

export default App
