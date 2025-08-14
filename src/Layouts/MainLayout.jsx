import React from 'react'
import NavBar from '../Components/NavBar'
import Fotter from '../Components/Fotter'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
  return <>
    
    <NavBar/>

    <Outlet/>

    <Fotter/>

  </>
}
