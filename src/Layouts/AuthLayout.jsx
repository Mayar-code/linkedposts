import { Navbar } from '@heroui/react'
import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../Components/NavBar'

export default function AuthLayout() {
  return <>

     <NavBar/>

    <div className="flex justify-center items-center bg-red-100 min-h-screen">
   
    <Outlet/>
     
     </div>
  
  </>
}
