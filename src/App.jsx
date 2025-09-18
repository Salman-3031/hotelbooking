import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const App = () => {

  const isOwnerPath = useLocation().pathname.includes('owner')
  return (
   <div className='bg-gray-500'>
   {!isOwnerPath && <Navbar/>}
   <Routes>
    <Route path='/' element={<Hero/>}/>
   </Routes>
   
   </div>
  )
}

export default App