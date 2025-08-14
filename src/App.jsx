import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './Layouts/MainLayout'
import FeedPage from './Pages/FeedPage'
import PostDetails from './Pages/PostDetails'
import Profile from './Pages/Profile'
import AuthLayout from './Layouts/AuthLayout'
import Login from './Pages/Login'
import Register from './Pages/Register'
import NotFound from './Pages/NotFound'
import ProtectedRoots from './Layouts/ProtectedRoots'
import AuthProtectedRoots from './Layouts/AuthProtectedRoots'

export default function App() {


  const router = createBrowserRouter([
    {
      path:'' , element: <MainLayout/> , children :[
        {index: true , element: <ProtectedRoots> <FeedPage/> </ProtectedRoots>} ,
        {path: 'post-details' , element:<ProtectedRoots> <PostDetails/> </ProtectedRoots>} ,
        {path: 'profile' , element: <ProtectedRoots> <Profile/> </ProtectedRoots>} ,
        {path: '*' , element: <NotFound/>} ,
      ]
    } ,
     
    {
      path: '' , element : <AuthLayout/>, children : [
        {path : 'login' , element : <AuthProtectedRoots> <Login/> </AuthProtectedRoots>} ,
        {path : 'register' , element :<AuthProtectedRoots>  <Register/> </AuthProtectedRoots>} ,
      ]

    }


  ])



  return <>
  

<RouterProvider router={router} ></RouterProvider>
  
  </>
}

 
