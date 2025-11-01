import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import New from './pages/New'
import Animate from './pages/Animate'
import Elevate from './pages/Elevate'
import Queen from './pages/Queen'
import Code from './pages/Code'
import Footer from './pages/Footer'
import Footer1 from './pages/Footer1'
import Icons from './pages/Icons'
import Icon2 from './pages/Icon2'


function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <div className='bg-black h-screen imggg'>
       <Navbar/>
    <Hero/>
    </div>
   
    <New/>
    <Animate/>
    <Elevate/>
    <Queen/>
    <Code/>
   <div className='flex bg-black  pt-10 text-2xl h-96 pl-10 text-gray-300'>
     <Footer/>
    <Footer1/>
    
   </div>
   <Icons/>
   <Icon2/>
   </div>
  )
}

export default App
