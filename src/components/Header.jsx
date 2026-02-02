import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className='mx-auto w-285 py-5 px-7  flex justify-between items-center bg-[#005555] text-white rounded-md'>
      <h1 className='text-xl'>Russo</h1>

      <nav className='space-x-5 text-sm'>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact Us</Link>
       
      </nav>
    </header>
  )
}

export default Header