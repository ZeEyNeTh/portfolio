import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { Navbar } from './components/Navbar/Navbar'
import { Home } from './components/Home/Home'
import { Portfolio } from './components/Portfolio/Portfolio'
import { About } from './components/About/About'
import { Footer } from './components/Footer/Footer'
import { Contact } from './Contact/Contact'
// import Port from './components/Port/Port'
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
  <Navbar />
  <Routes>
    <Route index element={<Layout><Home /></Layout>} />
    <Route path="portfolio" element={<Layout><Portfolio /></Layout>} />
    <Route path="about" element={<Layout><About /></Layout>} />
    <Route path="contact" element={<Layout><Contact /></Layout>} />
    {/* <Route path="port" element={<Layout><Port /></Layout>} /> */}
  </Routes>
</BrowserRouter>
  )
}

export default App
