import React, { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './Component/Home'
import Services from './Component/Services';
import Header from './Component/Header';
import Footer from './Component/Footer';

function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
      <BrowserRouter>
          <Header/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/services' element={<Services/>}></Route>
        </Routes>
        <Footer/>
      
      </BrowserRouter>
    </>
  )
}

export default App
