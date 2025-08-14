import { Button, Input } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useContext, useState } from 'react'
import { Form, useForm } from 'react-hook-form'
import { schema } from '../Schema/RegSchema';
import { Link, useNavigate } from 'react-router-dom';
import { sendLoginData } from '../Services/AuthServ';
import { loginSchema } from '../Schema/LogSchema';
import { AuthContext } from '../Context/AuthContext';






export default function Login() {
  
   const [loading, setloading] = useState(false) ;
    
  const [apiError, setApiError] = useState(null)

      const {handleSubmit , register ,formState:{errors , touchedFields} } = useForm({
              defaultValues :{
                email: '' ,
                password: '',
               
              } ,
              resolver: zodResolver(loginSchema) 

            ,
                      mode: "onBlur" ,
                      reValidateMode :"onChange"

      }) 

      const navigate = useNavigate();
       
      const {setIsLogged} = useContext(AuthContext)

       async  function signUp(userData){
               setloading(true)  ; 
                
               const response = await   sendLoginData(userData)   ;
               
               console.log(response);

               if ( response.message ) {
                   
                   localStorage.setItem('token', response.token)
                   setIsLogged(response.token)
                  navigate('/') 
      
               }
               else{
                  setApiError(response.error)
               }
      
               setloading(false);
      
               console.log(response)
                    }
      


  
  return <>
   
     <div className="bg-red-200 rounded-2xl shadow-2xl py-10 px-6 text-center ">
        <h1 className='text-3xl text-red-400 mb-4'> Sign In </h1>

              <form onSubmit= {handleSubmit(signUp)} className='flex flex-col gap-4'>

              <Input  isInvalid={Boolean(errors.email && touchedFields.email)} errorMessage={errors.email?.message} className='w-100' {...register('email')  } label="Email" placeholder="Enter your email" type="email" />
              <Input  isInvalid={Boolean(errors.password && touchedFields.password)} errorMessage={errors.password?.message} className='w-100' {...register('password')  } label="Password" placeholder="Enter your Password" type="password" />
                
                <Button isLoading={loading} radius="md" className='text-white bg-red-400 rounded-2xl py-1' type='submit'>Signin</Button>
                    
                    <div className='text-red-900'> Don't have account? <Link to={'/register'} className=' text-red-400' > Signup </Link> </div>

                    {apiError && <span className='text-center text-1.5xl text-red-400 '> {apiError} </span>}

              </form>


     </div>
    

   

  </>
}
