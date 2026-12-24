import { useState } from 'react'
import {useEffect} from 'react'
import {Routes,Route} from 'react-router'

import './App.css'
import "../src/index.css"
import Homepage from './pages/Homepage'
import CheckoutPage from './pages/CheckoutPage'
import Orders from './pages/Orders'
import Tracking from './pages/Tracking'
import PageNotFound from './pages/PageNotFound'

function App() {


  return (
    <>
    <title>Home</title>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='Checkout' element={<CheckoutPage/>}/>
      <Route path='Orders' element={<Orders/>}/>
      <Route path="Tracking" element={<Tracking/>}/>
      <Route path="*" element={<PageNotFound/>}/>
      
   
    </Routes>
     
    
   
    </>
  )

}
export default App
