import React from 'react'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <div className='relative'>
        <div className='absolute inset-0 z-20 pt-8 ' >
 <Header />
        </div>
       
        <main className='min-h-screen bg-white'>
            <Outlet />
        </main>
    </div>
  )
}

export default RootLayout