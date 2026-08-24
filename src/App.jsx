import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
<<<<<<< HEAD
import Home from './component/Home'
import Products from './component/Products'
import About from './component/About'
import Contact from './component/Contact'

function App() {

  return (
    <>
     
    <div>
      <h1>Hello React!</h1>
      <p>My first React project.</p>
    </div>
=======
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
>>>>>>> 1dff314f6f64466d8f518de90b60ed1846845342
    </>
  )
}

export default App
