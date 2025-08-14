
import * as zod from "zod"


 export const schema = zod
  .object({
    
        name: zod.string().nonempty('Name is required').min(3 , 'Minimum characters is 3').max( 15 , 'Maximum characters is 15') ,
        
        email: zod.string().nonempty('Email is required')  .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ , 'Invalid email') ,

        password: zod.string().nonempty('Password is required')
         .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$&*+])[A-Za-z\d!@#$&*+]{8,64}$/ , 'at least one lowercase & uppercase letter, at least one digit,  at least one special character, minimum length of 8 and a maximum length of 64') ,
        
         rePassword : zod.string().nonempty('Confirm your password') ,

         dateOfBirth: zod.coerce.date('Your date of birth is required') .refine((value)=> {
            const born = value.getFullYear() ;
            const year = new Date().getFullYear() ;
            const age =  year-born ;
            return age >=18 
         } , 'Minimum age is 18') ,

         gender : zod.string().nonempty('Your gender is required')
  })
  .refine( (data)=> data.password === data.rePassword ,{ path: ['rePassword'] , message : 'Password and Repassword are not match'} ) ;
