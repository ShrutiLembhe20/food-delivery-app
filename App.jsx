import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  let [cart, setCart] = useState([])
  return (
    <BrowserRouter>
       <Navbar cart={cart} setCart={setCart}/>
       <Routes>
        <Route path='/' element={<Home cart={cart} setCart={setCart}/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
       </Routes>
       <Footer/>

    </BrowserRouter>
  )
}

export default App