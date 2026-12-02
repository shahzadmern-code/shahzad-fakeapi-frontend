import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from "./components/Navbar";
import Products from './pages/Products';
import ProductDetails from "./pages/ProductDetails";
import { Routes,Route, Navigate } from 'react-router-dom'

function App() {
  

  return (
    <>
    <Navbar/>

    <Routes>
      <Route path="/" element={<Navigate to="/products"/>}/>
      <Route path="/products" element={<Products/>}/>
      <Route path="/products/:id" element={<ProductDetails/>}/>
    </Routes>
    
    </>
  )
}

export default App
