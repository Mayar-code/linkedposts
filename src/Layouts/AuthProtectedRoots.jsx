
import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

export default function AuthProtectedRoots({children}) {

let {isLogged} = useContext(AuthContext)

    return  !isLogged? children : <Navigate to={'/'}/>

}
