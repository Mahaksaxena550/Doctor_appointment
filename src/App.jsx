import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Navebar from './components/Navebar'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Login from './pages/Login'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Navebar/>}>

        <Route path='Home' element={<Home/>}></Route>
        <Route path='About' element={<About/>}></Route>
        <Route path='Services' element={<Services/>}></Route>
        <Route path='Login' element={<Login/>}></Route>

        </Route>
      </Routes>
    </>
  )
}

export default App
