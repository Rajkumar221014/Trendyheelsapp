import React from 'react'
import img1 from '../images/heel11.png'
import img2 from '../images/boot2.png'
import img3 from '../images/heel12.png'

const Animate = () => {
  return (
    <div className='h-screen flex mt-16   justify-center mb-32'>
      <div className=' bg-black hover:bg-[#533B4D] hover:text-black pl-28 pt-24 pr-12'>
        <img className='flex  ' src={img1} alt="" />
        <h1 className='text-4xl text-center pt-16  font-bold text-white'>HEELS</h1>
      </div>
      <div className=' bg-black hover:bg-pink-500 hover:text-black pr-28 pt-24 pl-20'>
        <img src={img2} alt="" />
         <h1 className='text-4xl text-center font-bold pt-16 text-white'>BOOTS</h1>
      </div>
    </div>
  )
}

export default Animate
