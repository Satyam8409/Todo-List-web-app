import { Eye,EyeOff } from 'lucide-react';
import {useForm} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import {registerUser} from '../authSlice';


/*SchemaValidation using zod*/
const signupSchema = z.object({
    firstName: z.string().min(3, "Minimum character should be 3").max(20,'atmost character should be 20'),
    emailId: z.string().email("Invalid Email"),
    password: z.string()
      .min(8, "Password is to weak")
      .max(57,'atmost character should be 57')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/, "Password must include at least one uppercase letter, one lowercase letter, and one special character")
});



export default function Signup(){
    const {register,handleSubmit,formState: { errors },} = useForm({ resolver: zodResolver(signupSchema) });
    const [showPassword, setShowPassword]=useState(false);
    const {isAuthenticated,loading,error}= useSelector((state)=>state.authen);
    const dispatch=useDispatch();
    const navigate=useNavigate();


    function onDataSubmit(formdata){
        // console.log(formdata);
        dispatch(registerUser(formdata));
    }

    // console.log(isAuthenticated, 'signup ka');
    

    useEffect(()=>{
        console.log(isAuthenticated);
        
        if(isAuthenticated){
            navigate('/')
        }
    },[isAuthenticated])

    return(
        <>
            <div className="min-h-screen flex items-center justify-center p-4"> {/* Centering container */}
                <div className="card w-96 bg-white shadow-xl "> {/* Existing card styling */}
                    <div className="card-body">
                        <h2 className="card-title justify-center text-3xl">Todolist</h2> {/* Centered title */} 

                        <form onSubmit={handleSubmit(onDataSubmit)}>
                            {/* firstName */}
                            <div className="form-control">
                                <label className="label mb-1"><span className="label-text">First Name</span></label>
                                <input className={`input input-bordered ${errors.firstName && 'input-error'}`} type="text" placeholder="John"  {...register('firstName')}/>
                                {errors.firstName && (<span className="text-error">{errors.firstName.message}</span>)}
                            </div>

                            {/* email */}
                            <div className="form-control  mt-4">
                                <label className="label mb-1"><span className="label-text">Email</span></label>
                                <input className={`input input-bordered ${errors.emailId && 'input-error'}`} type="email" placeholder="john@example.com" {...register('emailId')}/>
                                {errors.emailId && (<span className="text-error">{errors.emailId.message}</span>)}
                            </div>

                            {/* password field */}
                            <div className="form-control mt-4">
                                <label className="label mb-1"><span className="label-text">Password</span></label>
                                <div className="relative">
                                    <input type={showPassword ? "text" : "password"} placeholder="••••••••" className={`input input-bordered ${errors.password && 'input-error'}`}  {...register('password')}/>
                                    <button type='button' onClick={()=>setShowPassword(!showPassword)} className="absolute top-2.5 right-8  text-gray-500 hover:text-gray-700" >
                                        {showPassword?(<Eye />):(<EyeOff />) }
                                    </button>
                                </div>
                                {errors.password && (<span className="text-error">{errors.password.message}</span>)}
                            </div>
                                    
                            {/* submit button field -->yahi pe loading kaam aayega */} 
                            <div className="form-control mt-6 flex justify-center">
                                <button type="submit" className={`btn btn-primary `}>Sign Up</button>{/* jaise hi loading true hua css loading apply ho jayega or button pe ek spinner aa jayega */}
                            </div>       
                        </form>

                        {/* link to go on logiin page */}
                        <div className="text-center mt-6">
                          <span className="text-sm">Already have an account?{' '}
                            <NavLink to="/login" className="link link-primary">
                              Login
                            </NavLink>
                          </span>
                        </div>
                  </div>
                </div>
            </div>

        </>
    )
}

