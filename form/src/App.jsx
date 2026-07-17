import React from 'react'
import { Outlet, Link } from 'react-router-dom'

const App = () => {
  return (
    <div className='h-screen w-full bg-black'>
      <header className='h-[10%] w-full border-5 border-black bg-white text-2xl text-black flex justify-center items-center font-serif'>
        <div><p>FORM SUBMISSION</p></div>
      </header>
      <main className='bg-indigo-200 h-[90%] w-full'>
        <Outlet />
      </main>



    </div>
  )
}

export default App
