import React, { useContext, useState } from 'react'
import {Navbar as HeroNavbar , NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@heroui/react";
import { AuthContext } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function NavBar() {
  
    let { isLogged , setIsLogged} = useContext(AuthContext)

    const navigate =useNavigate()

    function Logout(){
      localStorage.removeItem('token')
      setIsLogged(null)
      navigate('/login')

    }
   
 return <>
     
    <HeroNavbar className='bg-red-200 p-0'>
      <NavbarBrand>
        
        <p className="font-bold  text-2xl text-red-900">Linked Posts</p>
      </NavbarBrand>
       
      <NavbarContent justify="end">

        {isLogged?   <NavbarItem>
          <Button onClick={Logout} as={Link} className='text-red-900 text-1.5xl' color="danger" href="#" variant="flat">
            Logout
          </Button>
        </NavbarItem> : 
        <>
        
        <NavbarItem className="hidden lg:flex">
           <Button as={Link}  className='text-red-900 text-1.5xl mx-5' color="danger" href="/login" variant="flat">
            Sign In
          </Button>
        </NavbarItem>
        <NavbarItem>
          <Button as={Link}  className='text-red-900 text-1.5xl ' color="danger" href="/register" variant="flat">
            Sign Up
          </Button>
        </NavbarItem>
        
        </> }
        
      </NavbarContent>
    </HeroNavbar>

  </>
}
