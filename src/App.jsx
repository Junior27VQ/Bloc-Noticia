import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';

function App() {

  return (
    <div>
      <Header />
      <ListaNoticias />
    </div>
  )
}

export default App
