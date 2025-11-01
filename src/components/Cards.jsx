import React from 'react'
import img from '../images/heel2.jpg'
import img1 from '../images/heel1.jpg'
import img2 from '../images/heel3.jpg'
import img3 from '../images/heel4.jpg'

const Cards = () => {
  return (
    <div className='flex'>
    
    <div className='mt-28 ml-14 shadow-pink-300 shadow-lg  w-80 hover:shadow-sky-500'>
      
      <div>
           <img  className=' pt-20 pl-7 h-96 w-72  object-cover' src={img} alt="" />
           <div className='mt-7 mb-3'>
 <h1 className='ml-24  font-semibold'>Glitter</h1>
        <h1 className='  ml-24 font-extralight'>$89</h1>
           </div>
         
      </div>
      

        
        
    </div>      
        <div className='mt-28 ml-10 shadow-pink-300 shadow-lg w-80  hover:shadow-sky-500'>
      
      <div>
           <img  className=' pt-20 pl-7 h-96 w-72  object-cover' src={img1} alt="" />
           <div className='mt-7 mb-3'>
             <h1 className='ml-24  font-semibold'>Hearts</h1>
        <h1 className='  ml-24 font-extralight'>$99</h1>
           </div>
         
      </div>
      

        
        
    </div>      
        <div className='mt-28 ml-10 shadow-pink-300 shadow-lg  w-80 hover:shadow-sky-500'>
      
      <div>
           <img  className=' pt-10 pl-7 h-96 w-72   object-cover' src={img2} alt="" />
          <div className='mt-7 mb-3'>
            <h1 className='ml-24  font-semibold'>Inferno</h1>
        <h1 className='  ml-24 font-extralight'>$69</h1>
          </div>
      </div>
      

        
        
    </div>      
        <div className='mt-28 ml-10 shadow-pink-300 shadow-lg  w-80 hover:shadow-sky-500'>
      
      <div>
           <img  className=' pt-10 pl-7 h-96 w-72  object-cover' src={img3} alt="" />
         <div className='mt-7 mb-3'>
           <h1 className='ml-24  font-semibold'>sweet</h1>
        <h1 className='  ml-24 font-extralight'>$79</h1>
         </div>
      </div>
      

        
        
    </div>      
    </div>
    
    
  )
}

export default Cards
