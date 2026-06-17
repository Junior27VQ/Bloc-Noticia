import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/inicio" element={
          <ListaNoticias />
        } />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
