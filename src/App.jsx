import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Navebar from './components/Navebar'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Login from './pages/Login'
import Sign_up from './pages/Sign_up'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Navebar/>}>

        <Route index element={<Home />} />
        <Route path='Home' element={<Home/>}></Route>
        <Route path='About' element={<About/>}></Route>
        <Route path='Services' element={<Services/>}></Route>

        </Route>
        <Route path='Login' element={<Login/>}></Route>
        <Route path='sign_up' element={<Sign_up/>}></Route>
      </Routes>
    </>
  )
}

export default App
