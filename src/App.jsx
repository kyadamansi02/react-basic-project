import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './component/Header'
import Home from './component/Home'
import About from './component/About'
import Contact from './component/Contact'
import { Routes, Route, Link } from "react-router-dom";
import Footer from './component/Footer'



function App() {
  return (
    <>
      <Header/>
      <main className='Container'>
       
         <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
</Routes>
       
      </main>
      <Footer/>
    </>
  )
}

export default App
