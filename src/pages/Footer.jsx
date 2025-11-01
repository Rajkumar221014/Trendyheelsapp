import React from 'react'

const Footer = () => {
  return (
    <div className=''>
       <div className='flex'>
        <div className="relative ">
          <h3 className="text-[#841F9F] font-bold">Fierce</h3>
          <h3 className="text-red-900 font-bold">Queen</h3>
          <span className="absolute -top-4 -right-16 tracking-tight leading-none transform rotate-[-90deg] px-6 py-10 text-[#808080]">
            .COM
          </span>
         
        </div>
       </div>
       <div className='mt-5'>
          <h1>8635 W Sahara Ave</h1>
          <h1>Suite 4007</h1>
          <h1>Las Vegas, NV 89128</h1>
          <h1>United States </h1>
       </div>
       
    </div>
  )
}

export default Footer
