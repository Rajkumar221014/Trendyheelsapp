import React from 'react'

const Footer1 = () => {
  return (
<div className='flex'>
        <div className='ml-32'>
      <h1 className='text-4xl text-white'>Service</h1>
      <div className='mt-10 font-thin'>
        <h1>Shipping and returns</h1>
        <h1>Sizing Chart</h1>
        <h1>Order cancel</h1>
        <h1>FAQ</h1>
      </div>
    </div>
<div className='ml-32'>
    <h1 className='text-4xl text-white '>HELP</h1>
    <div className='mt-10 font-thin'>
        <h1>Conditions of use </h1>
        <h1>Privacy Policy</h1>
        <h1>Cookie policy</h1>
    </div>
</div>
<div className='ml-32 mr-6'>
<h1 className='text-4xl text-nowrap text-white'>Subscribe to our newsletter</h1>
<div className='mt-10'>
    <h2 className="text-3xl  border pl-1 border-white px-40  text-white  w-60  inline">Email</h2>
          <button className="hover:text-pink-500" ><i class="ri-file-copy-line" ></i></button>
</div>
         <div className='mt-4'> 
            
        <i class="ri-square-line"></i>
        <h1 className='inline ml-3'>I accept the terms and conditions of fierceQueen.com</h1>
             </div>
             
</div>


</div>

  )
}

export default Footer1
