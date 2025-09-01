import React, { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './Component/Home'
import Services from './Component/Services';
import Header from './Component/Header';
import Footer from './Component/Footer';
import AboutUs from './Component/AboutUs';
import ContactUs from './Component/ContactUs';
import Industries from './Component/Industries';

function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
      <BrowserRouter>
          <Header/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/services' element={<Services/>}></Route>
          <Route path='/aboutus' element={<AboutUs/>}></Route>
          <Route path='/contactus' element={<ContactUs/>}></Route>
          <Route path='/industries' element={<Industries/>}></Route>
        </Routes>
        <Footer/>
      
      </BrowserRouter>
    </>
  )
}

export default App
