import React from 'react'
import Navbar from './Components/Navbar'
import ProductList from './Components/ProductList'
import Cart from './Components/Cart'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
   <>
  <BrowserRouter>
  <Navbar/>
  <Routes>
<Route path='/' element={<ProductList/>}/>
<Route path='/cart' element={<Cart/>}/>





  </Routes>
  
  
  </BrowserRouter>
   </>
  )
}

export default App