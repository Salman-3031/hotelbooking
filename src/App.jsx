import React from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'

const App = () => {

  const isOwnerPath = useLocation().pathname.includes('owner')
  return (
   <div className='h-[2000px] bg-gray-500'>
   {!isOwnerPath && <Navbar/>}
   </div>
  )
}

export default App