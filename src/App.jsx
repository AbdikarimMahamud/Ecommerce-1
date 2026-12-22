import { useState } from 'react'
import {useEffect} from 'react'
import {Routes,Route} from 'react-router'

import './App.css'
import "../src/index.css"
import Homepage from './pages/Homepage'

function App() {
 

  return (
    <>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
    </Routes>
     
    
   
    </>
  )

}
export default App
