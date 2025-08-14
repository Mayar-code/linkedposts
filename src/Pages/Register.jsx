import { Button, Input, Select, SelectItem } from '@heroui/react'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { p, path } from 'framer-motion/client'
import { sendRegisterData } from '../Services/AuthServ'
import { Link, useNavigate } from 'react-router-dom'
import { schema } from '../Schema/RegSchema'


 




export default function Register() {

         const [loading, setloading] = useState(false) ;
  
        const [apiError, setApiError] = useState(null)

    const {handleSubmit , register ,formState:{errors , touchedFields} } = useForm({
        defaultValues :{
          name : '',
          email: '' ,
          password: '',
          rePassword: '',
          dateOfBirth : '' ,
          gender: '',
        } ,
        
        resolver: zodResolver(schema),

        mode: "onBlur" ,
        reValidateMode :"onChange"

    })
 

    const navigate = useNavigate();

    async  function signUp(userData){
         setloading(true)  ; 
          
         const response = await   sendRegisterData(userData)   ;
         
         if ( response.message ) {
             
            navigate('/login') 

         }
         else{
            setApiError(response.error)
         }

         setloading(false);

         console.log(response)
              }



    return <>  
     
    <div className="bg-red-200 rounded-2xl shadow-2xl py-3 px-6 text-center "> 
    
    <h1 className='text-3xl text-red-400 '> Sign Up </h1>

    <form onSubmit={handleSubmit(signUp)} className='w-100 my-6 flex flex-col  gap-4'>

       <Input isInvalid={Boolean(errors.name && touchedFields.name)} errorMessage={errors.name?.message} label="Name " {...register('name')  } type="text" />
       <Input isInvalid={Boolean(errors.email && touchedFields.email)} errorMessage={errors.email?.message} label="Email " {...register('email')  } type="email" />
       <Input isInvalid={Boolean(errors.password && touchedFields.password)} errorMessage={errors.password?.message} label="Password " {...register('password')  } type="password" />
       <Input isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)} errorMessage={errors.rePassword?.message} label="Confirm Password " {...register('rePassword')  } type="password" />
        
      
    
     
     <div className="flex gap-3 ">
             
                <Input isInvalid={Boolean(errors.dateOfBirth && touchedFields.dateOfBirth)} errorMessage={errors.dateOfBirth?.message} label="Date Of Birth"  {...register('dateOfBirth')} type="date" /> 
            <Select isInvalid={Boolean(errors.gender && touchedFields.gender)} errorMessage={errors.gender?.message}  className="" label="Gender" placeholder="Select Your Gender"  {...register('gender')}>

         <SelectItem key={'male'} > Male </SelectItem>
         <SelectItem key={'female'} > Female </SelectItem>

    </Select>
           
     </div>  
       
    <Button isLoading={loading} radius="md" className='mt-5 bg-red-400  text-white p-5 w-100' type='submit'>Signup</Button>
       <div className=' text-red-900' > Have an account? <Link to={'/login'} className=' text-red-400'  > Signin </Link> </div>
      {apiError && <span className='text-center text-1.5xl text-red-400 '> {apiError} </span>}
  
    </form>

    </div>
   

 
  </>
}
