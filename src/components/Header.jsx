import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
      <div 
        className="flex flex-row bg-green-400 px-10 py-5 items-center justify-between">
        <div className='font-bold text-white'>
          <Link to="/">NoteDump</Link>
        </div>
        <div className='flex gap-4 font-bold text-white'>
          <Link to="/about">About</Link>
          <Link to="/notes">Notes</Link>
        </div>
      </div>
    </>
  )
}

export default Header