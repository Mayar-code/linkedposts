
import React, { Children, useContext, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'




export default function ProtectedRoots({children}) {


   let {isLogged} = useContext(AuthContext)

    return isLogged? children : <Navigate to={'/login'}/>

}
