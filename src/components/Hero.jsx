import React from 'react'

const Hero = () => {
  return (
   <div >
     <div className=' mt-60 ml-28 '>
      <div>
        <h2 className='text-[#808080] text-4xl uppercase'>welcome honey!</h2>
      </div>
      <div className='text-white uppercase text-6xl mt-6'>
        <h1 className='text-pink-900'>step up</h1>
        <h1 className='text-pink-900 '>your style</h1>
      </div>
      <div className='text-white mt-7 text-1.5xl'>
        <h1>Just find your perfect pair of heels and</h1>
        <h1>add some edge to your look.</h1>
      </div>
      <div className='text-black mt-6'>
        <button className=' px-8 py-3 bg-pink-200 hover:bg-pink-500' >Go Shopping</button>
      </div>
    </div>
   </div>
  )
}

export default Hero
