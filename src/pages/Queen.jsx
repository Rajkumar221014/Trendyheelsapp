import React from 'react'
import img1 from '../images/queen1.jpg'
import img2 from '../images/queen3.jpg'
import img3 from '../images/queen9.jpg'
const Queen = () => {
  return (
    <div className='h-screen bg-black pb-10'>
      <div>
        <h1 className='text-white text-4xl pt-14 pl-10 font-mono font-bold'>QUEENS</h1>
        </div>
        <div className='mt-10 ml-4 '>
            <div className='flex items-center justify-center gap-12'>
              <div className='  w-96 h-[33rem] blur-sm hover:blur-none '>
               <img className='w-full h-full' src={img1} alt="" />
              <div className='mt-4 flex justify-between'>
                <div>
                     <h1 className='text-white'>Senorita</h1>
               <h2 className='text-white'>Clasic</h2>
                </div>
               <div>
                <button className='bg-white px-2 py-2 rounded-xl'>Buy</button>
               </div>
              </div>
            </div>

             <div className='  w-96 h-[38rem]'>
               <img className='h-full w-full'  src={img2} alt="" />
              <div className='mt-4 flex justify-between'>
                <div>
                     <h1 className='text-white'>Lustyyyy</h1>
               <h2 className='text-white'>Aura++</h2>
                </div>
               <div>
                <button className='bg-white px-6 py-2 rounded-xl hover:bg-pink-500 hover:text-white'>Buy</button>
               </div>
              </div>
            </div>
             <div className='  w-96 h-[33rem] blur-sm hover:blur-none '>
               <img className='h-full w-full'  src={img3} alt="" />
              <div className='mt-4 flex justify-between'>
                <div>
                     <h1 className='text-white'>Funky</h1>
               <h2 className='text-white'>Futura</h2>
                </div>
               <div>
                <button className='bg-white px-2 py-2 rounded-xl'>Buy</button>
               </div>
              </div>
            </div>

            </div>
        
      </div>
    </div>
  )
}

export default Queen
