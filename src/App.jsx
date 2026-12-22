import { useState } from 'react'
import {useEffect} from 'react'
import {Routes,Route} from 'react-router'

import './App.css'
import "../src/index.css"
import Homepage from './pages/Homepage'
import CheckoutPage from './pages/CheckoutPage'

function App() {
 

  return (
    <>
    <title>Home</title>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='Checkout' element={<CheckoutPage/>}/>
   
    </Routes>
     
    
   
    </>
  )

}
export default App
