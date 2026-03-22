import { useState, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Index } from './pages/Index'
import { Header } from './componments/Header'
import { Footer } from './componments/Footer'

function App() {
  const menuRef = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)]

  return (
    <>
      <Header section={menuRef} />
      <Routes>
        <Route element={<Index section={menuRef} />} path="/" />
      </Routes>
      <Footer />
    </>
  )
}

export default App
