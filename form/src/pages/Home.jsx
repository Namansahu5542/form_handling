import React from 'react'
import { NavLink } from 'react-router-dom'
const Home = () => {
    
    return (
        <div className='h-full w-full bg-black flex justify-center items-center text-2xl font-serif'>
            <NavLink  className='h-20 w-auto flex justify-center items-center text-center border-3 border-white m-auto p-2 text-2xl text-white font-bold' to='/form'><button     >Click here to fill form  </button> </NavLink>
        </div>
    )
}

export default Home
