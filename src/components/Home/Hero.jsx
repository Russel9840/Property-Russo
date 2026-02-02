import React from 'react'

const Hero = () => {
  return (
    <section className='relative'>
<div className='bg-[url("https://plus.unsplash.com/premium_photo-1686090449192-4ab1d00cb735?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] h-screen bg-cover' />
<div className='absolute inset-0 bg-black/40'/>
<div className='h-screen absolute inset-0 flex flex-col  items-center justify-center gap-4'>
  <h2 className='text-white text-4xl'>Easiest way to find your dream house</h2>

  <div className='space-x-4'>
    <input type="text" className='bg-white py-3 px-7 rounded-full' placeholder='Your location e.g. Hanumanghat' />
    <button className='bg-[#005555] text-white py-3 px-4 rounded-full'>Search</button>
  </div>
</div>

    </section>
  )
}

export default Hero